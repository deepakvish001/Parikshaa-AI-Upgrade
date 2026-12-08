import { describe, expect, it } from "vitest";
import { PROCTORING_PRESETS } from "@parikshaa/core/browser";
import { startBlocks, virtualCameraOf, virtualCameraOfStream } from "./virtual-camera.ts";

/** §6.2: the well-known virtual cameras by name; in Maximum, one (or a second screen) keeps the contest from starting. */

describe("a virtual camera", () => {
  it("is known by its name", () => {
    for (const label of ["OBS Virtual Camera", "ManyCam Virtual Webcam", "Snap Camera", "XSplit VCam", "CamTwist", "mmhmm", "Some Virtual Cam"]) {
      expect(virtualCameraOf({ label })).toBe(label);
    }
  });

  it("is not a real one, nor a camera not yet allowed (no name)", () => {
    for (const label of ["FaceTime HD Camera", "Integrated Webcam (0bda:58f4)", "Logitech BRIO", "fake_device_0", "Jobs camera", ""]) {
      expect(virtualCameraOf({ label })).toBeNull();
    }
    expect(virtualCameraOf(null)).toBeNull();
    expect(virtualCameraOfStream({ getVideoTracks: () => [{ label: "OBS Virtual Camera" }] } as unknown as MediaStream)).toBe("OBS Virtual Camera");
  });

  it("keeps a long name to 80 characters", () => {
    expect(virtualCameraOf({ label: `Virtual ${"x".repeat(200)}` })).toHaveLength(80);
  });
});

describe("what keeps a contest from starting", () => {
  it("is a second screen or a virtual camera in Maximum, nothing in Strict or Standard", () => {
    const both = { extendedDisplay: true, virtualCamera: "OBS Virtual Camera" };
    expect(startBlocks(PROCTORING_PRESETS.maximum, both)).toEqual(["second_screen", "virtual_camera"]);
    expect(startBlocks(PROCTORING_PRESETS.maximum, { extendedDisplay: false, virtualCamera: null })).toEqual([]);
    expect(startBlocks(PROCTORING_PRESETS.strict, both)).toEqual([]);
    expect(startBlocks(PROCTORING_PRESETS.standard, both)).toEqual([]);
    expect(startBlocks(null, both)).toEqual([]);
  });
});
