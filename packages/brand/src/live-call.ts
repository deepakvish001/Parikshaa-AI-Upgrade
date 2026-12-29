/**
 * A live interview's call in the browser (row 106; docs/HIRE-V2.md §10 M5;
 * docs/hire/lanes/L6.md), for the candidate's page, the console and the
 * candidate's phone. No React and no words: `live-room.tsx` is the page.
 *
 * {@link Call} is what a page holds; {@link livekitCall} makes one over
 * LiveKit's client (livekit-client, Apache-2.0), fetched only when someone
 * joins; {@link localCall} stands in where the server has the fake provider.
 *
 * On a poor network a call does less rather than end: {@link Ladder} says when
 * the picture goes, and when the room is given up for the interview's link.
 */

export interface CallPass {
  readonly provider: "livekit" | "fake";
  readonly url: string;
  readonly pass: string;
  readonly identity: string;
}

/** What someone in the call shows and says. */
export interface CallPerson {
  readonly identity: string;
  readonly me: boolean;
  readonly speaking: boolean;
  readonly micOn: boolean;
  /** Put into a video element, and taken out again by what it returns. Null: nothing to show. */
  readonly camera: Picture | null;
  readonly screen: Picture | null;
}
export type Picture = (element: HTMLVideoElement) => () => void;

/** `again`: the connection was lost and is being made again. */
export type CallState = "joining" | "on" | "again" | "ended";
/** Why it ended: they left; they joined on another device; they were put out; the interview is over; the connection. */
export type CallEnd = "left" | "elsewhere" | "removed" | "over" | "lost";

export interface CallView {
  readonly state: CallState;
  readonly end: CallEnd | null;
  /** The connection as the provider reads it, mine. */
  readonly poor: boolean;
  readonly people: readonly CallPerson[];
  readonly mic: boolean;
  readonly camera: boolean;
  readonly sharing: boolean;
  /** No pictures, mine or theirs: only sound. */
  readonly soundOnly: boolean;
  /** The browser keeps sound off until something is pressed. */
  readonly muffled: boolean;
}

export interface Call {
  readonly view: () => CallView;
  /** Told after each change. Returns how to stop. */
  readonly subscribe: (changed: () => void) => () => void;
  setMic(on: boolean): Promise<void>;
  setCamera(on: boolean): Promise<void>;
  setSharing(on: boolean): Promise<void>;
  setSoundOnly(on: boolean): Promise<void>;
  hear(): Promise<void>;
  leave(): Promise<void>;
}

/** What one joins with. The phone sends its back camera and hears nothing. */
export interface JoinOptions {
  readonly mic: boolean;
  readonly camera: boolean;
  readonly back?: boolean | undefined;
}

export type JoinCall = (pass: CallPass, options: JoinOptions) => Promise<Call>;

/** A picture goes after the connection has been poor this long; and the room is given up after it has been away this long. */
export const POOR_MS = 8_000;
export const AWAY_MS = 25_000;

export type Rung = "video" | "sound" | "link";

/**
 * How far down a call has gone: pictures and sound, sound alone, the outside
 * link. Down by itself, on what the network does; up only when someone asks,
 * so a call on the edge does not flicker between two states.
 */
export class Ladder {
  #rung: Rung = "video";
  #poorSince: number | null = null;
  #awaySince: number | null = null;

  get rung(): Rung {
    return this.#rung;
  }

  /** The call as it is at `now`. Returns the rung it stands on after that. */
  read(call: Pick<CallView, "state" | "end" | "poor">, now: number): Rung {
    this.#poorSince = call.poor || call.state === "again" ? (this.#poorSince ?? now) : null;
    this.#awaySince = call.state === "again" ? (this.#awaySince ?? now) : null;
    if (this.#rung === "video" && this.#poorSince !== null && now - this.#poorSince >= POOR_MS) this.#rung = "sound";
    if ((call.state === "ended" && call.end === "lost") || (this.#awaySince !== null && now - this.#awaySince >= AWAY_MS)) this.#rung = "link";
    return this.#rung;
  }

  /** Someone asks for pictures, or for the room, again. */
  up(): void {
    this.#rung = "video";
    this.#poorSince = null;
    this.#awaySince = null;
  }
}

const EMPTY: Omit<CallView, "people"> = { state: "joining", end: null, poor: false, mic: false, camera: false, sharing: false, soundOnly: false, muffled: false };

/** A view kept, and told of. */
class Board {
  #view: CallView = { ...EMPTY, people: [] };
  readonly #heard = new Set<() => void>();
  readonly view = () => this.#view;
  readonly subscribe = (changed: () => void) => {
    this.#heard.add(changed);
    return () => void this.#heard.delete(changed);
  };
  set(next: Partial<CallView>): void {
    this.#view = { ...this.#view, ...next };
    for (const h of [...this.#heard]) h();
  }
}

const show =
  (track: { attach(e: HTMLMediaElement): unknown; detach(e: HTMLMediaElement): unknown }): Picture =>
  (element) => {
    track.attach(element);
    return () => void track.detach(element);
  };

export const livekitCall: JoinCall = async (pass, options) => {
  const { Room, RoomEvent, Track, ConnectionQuality, ConnectionState, DisconnectReason, VideoPresets } = await import("livekit-client");
  type Person = InstanceType<typeof Room>["localParticipant"] | (InstanceType<typeof Room>["remoteParticipants"] extends Map<string, infer P> ? P : never);
  const board = new Board();
  const room = new Room({
    // Only what is on the screen, at the size it has there.
    adaptiveStream: true,
    dynacast: true,
    stopLocalTrackOnUnpublish: true,
    videoCaptureDefaults: { resolution: VideoPresets.h540.resolution, ...(options.back === true ? { facingMode: "environment" as const } : {}) },
    publishDefaults: { simulcast: true, videoEncoding: VideoPresets.h540.encoding },
  });
  let end: CallEnd | null = null;
  let wasCamera = false;
  const sounds = new Map<string, HTMLMediaElement>();

  // A picture is the same function for as long as its track is, so a page does not put it in again at every change.
  const pictures = new WeakMap<object, Picture>();
  const picture = (person: Person, source: (typeof Track.Source)[keyof typeof Track.Source]): Picture | null => {
    const publication = person.getTrackPublication(source);
    const track = publication?.track;
    if (publication === undefined || track === undefined || publication.isMuted) return null;
    if (!pictures.has(track)) pictures.set(track, show(track));
    return pictures.get(track)!;
  };
  const read = () => {
    const mine = room.localParticipant;
    const people = [mine, ...room.remoteParticipants.values()].map(
      (p): CallPerson => ({
        identity: p.identity === "" ? pass.identity : p.identity,
        me: p === mine,
        speaking: p.isSpeaking,
        micOn: p.isMicrophoneEnabled,
        camera: picture(p, Track.Source.Camera),
        screen: picture(p, Track.Source.ScreenShare),
      }),
    );
    board.set({
      state: end !== null ? "ended" : room.state === ConnectionState.Connected ? "on" : room.state === ConnectionState.Connecting ? "joining" : "again",
      end,
      poor: mine.connectionQuality === ConnectionQuality.Poor || mine.connectionQuality === ConnectionQuality.Lost,
      people,
      mic: mine.isMicrophoneEnabled,
      camera: mine.isCameraEnabled,
      sharing: mine.isScreenShareEnabled,
      muffled: !room.canPlaybackAudio,
    });
  };
  const pictureOff = (on: boolean) => {
    for (const p of room.remoteParticipants.values()) for (const t of p.videoTrackPublications.values()) t.setSubscribed(!on);
  };

  room.on(RoomEvent.TrackSubscribed, (track, _publication, person) => {
    if (track.kind !== Track.Kind.Audio) return;
    const element = track.attach();
    sounds.set(`${person.identity}/${track.sid ?? ""}`, element);
    document.body.append(element);
  });
  room.on(RoomEvent.TrackUnsubscribed, (track, _publication, person) => {
    for (const element of track.detach()) element.remove();
    sounds.delete(`${person.identity}/${track.sid ?? ""}`);
  });
  // A camera turned on after the pictures went stays out, too.
  room.on(RoomEvent.TrackPublished, (publication) => {
    if (board.view().soundOnly && publication.kind === Track.Kind.Video) publication.setSubscribed(false);
  });
  room.on(RoomEvent.Disconnected, (reason) => {
    end ??=
      reason === DisconnectReason.CLIENT_INITIATED
        ? "left"
        : reason === DisconnectReason.DUPLICATE_IDENTITY
          ? "elsewhere"
          : reason === DisconnectReason.PARTICIPANT_REMOVED
            ? "removed"
            : reason === DisconnectReason.ROOM_DELETED
              ? "over"
              : "lost";
    for (const element of sounds.values()) element.remove();
    sounds.clear();
    read();
  });
  for (const event of [
    RoomEvent.ConnectionStateChanged,
    RoomEvent.ConnectionQualityChanged,
    RoomEvent.ActiveSpeakersChanged,
    RoomEvent.ParticipantConnected,
    RoomEvent.ParticipantDisconnected,
    RoomEvent.TrackSubscribed,
    RoomEvent.TrackUnsubscribed,
    RoomEvent.TrackMuted,
    RoomEvent.TrackUnmuted,
    RoomEvent.LocalTrackPublished,
    RoomEvent.LocalTrackUnpublished,
    RoomEvent.AudioPlaybackStatusChanged,
  ] as const)
    room.on(event, read);

  try {
    await room.connect(pass.url, pass.pass);
  } catch {
    // Its own words are for a developer ("could not establish pc connection").
    throw new Error("The call did not connect from this network. Try again, or use the interview's link.");
  }
  const mine = room.localParticipant;
  // In the room first: one without a camera, or who says no to it, can still hear and be heard.
  if (options.mic) await mine.setMicrophoneEnabled(true).catch(() => undefined);
  if (options.camera) await mine.setCameraEnabled(true).catch(() => undefined);
  read();
  return {
    view: board.view,
    subscribe: board.subscribe,
    setMic: async (on) => (await mine.setMicrophoneEnabled(on), read()),
    setCamera: async (on) => (await mine.setCameraEnabled(on), read()),
    setSharing: async (on) => (await mine.setScreenShareEnabled(on), read()),
    setSoundOnly: async (on) => {
      if (on === board.view().soundOnly) return;
      board.set({ soundOnly: on });
      pictureOff(on);
      if (on) {
        wasCamera = mine.isCameraEnabled;
        await Promise.all([mine.setCameraEnabled(false), mine.setScreenShareEnabled(false)]);
      } else if (wasCamera) await mine.setCameraEnabled(true);
      read();
    },
    hear: async () => (await room.startAudio(), read()),
    leave: async () => {
      end ??= "left";
      await room.disconnect();
      read();
    },
  };
};

/** One's own camera and nobody else: for the fake provider, so the page can be worked on without an account. */
export const localCall: JoinCall = async (pass, options) => {
  const board = new Board();
  const media = await navigator.mediaDevices?.getUserMedia({ video: options.camera, audio: options.mic }).catch(() => null);
  const mine: Picture = (element) => {
    element.srcObject = media ?? null;
    return () => {
      element.srcObject = null;
    };
  };
  const read = (next: Partial<CallView> = {}) => {
    const now = { ...board.view(), ...next };
    board.set({ ...next, people: now.state === "ended" ? [] : [{ identity: pass.identity, me: true, speaking: false, micOn: now.mic, camera: now.camera && media != null ? mine : null, screen: null }] });
  };
  read({ state: "on", mic: options.mic, camera: options.camera });
  return {
    view: board.view,
    subscribe: board.subscribe,
    setMic: async (on) => read({ mic: on }),
    setCamera: async (on) => read({ camera: on }),
    setSharing: async () => undefined,
    setSoundOnly: async (on) => read({ soundOnly: on, camera: !on }),
    hear: async () => undefined,
    leave: async () => {
      media?.getTracks().forEach((t) => t.stop());
      read({ state: "ended", end: "left" });
    },
  };
};

export const joinCall: JoinCall = (pass, options) => (pass.provider === "fake" ? localCall : livekitCall)(pass, options);
