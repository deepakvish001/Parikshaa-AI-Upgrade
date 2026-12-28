# ML Problems, Web Problems aur Code Studio: build ka record (28 Dec 2026)

Coordinator: `session_01MiRzQ7W2DTsxgVom3je2T6`, branch `deepakvish001/funny-planck-xvzfkp`, PR #210.
Naya session yahin se uthaye.

## Owner ne kya kaha (28 Dec 2026)

- ML ke 1,163 problems (M0–M14, [ML-AI-PLAN.md](ML-AI-PLAN.md)) ek saath, kai parallel sessions me; har problem me visualization.
- Code Studio ka pehla hissa (files, live preview, HTML/CSS/JS ki jaanch) parallel, phir live.
- Teen alag pages, ek hi design: aaj ka "Problems" → **DSA Problems**, naya **ML Problems**, naya **Web Problems**.
- Limit poori use karo; quality premium; chhota topic bhi na chhoote; kram M0 se M14.
- Diye hue 8 screenshot (TensorTonic) sirf page ke dhaanche ke liye hain: statement, formula, visualization, examples, hints,
  requirements, constraints, daayein editor aur test cases. Unke sawaal, vaakya, numbers, examples, visual aur roop nahi lene.

## Design (sab lanes ka saanjha niyam)

1. **Content**: folder `content/launch/ML/<chapter>/problems/<slug>`; source `content/incoming/compact/ML/<chapter>/NN-slug.txt`;
   track `ML` `language-tracks.json` me (`library: numpy`, prefix `ml-`, 15 module = M0–M14, 111 chapter).
   Brief `docs/content/SESSION-BRIEF-ML.md`.
2. **Visualization = data, code nahi.** Writer `=== viz` me Python likhta hai jo frames banata hai; build use chala kar JSON
   (`parikshaa.visual/scene@1`) item ke `visuals` me rakhta hai; web usi ek renderer se dikhata hai (Play, slider, chunaav, table view,
   alt). Koi script learner ke browser me content se nahi chalti.
3. **scene@1**: `controls` (0–2: slider ya choices), `scenes` (har control ke mel par frames), har frame me `layers`:
   `plot` (line, area, points, arrows, segments, contour), `cells` (matrix/heatmap), `bars`, `graph` (nodes, edges), aur `caption` (en, hg).
4. **Pages**: `practice` = DSA Problems; `ml` = ML Problems; `web` = Web Problems. Teeno ek hi list component par.
5. **Web problem**: kai files + tests; preview alag origin wale sandboxed iframe me; submit ki jaanch server par.

## Lanes

| Lane | Kya | Session | Branch | Haal |
|---|---|---|---|---|
| (coordinator) | seam: track JSON, brief, scene@1 spec, namoona | ye | funny-planck | chal raha |
