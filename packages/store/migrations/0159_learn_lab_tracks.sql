-- The catalogue of Learn's labs (docs/learn/DATA-LABS.md DL4; PREP-TRACKER 198): a lab's track and skill, and its tables
-- as the page of tables tells of them. What is published before this has none until its next version is.
--
-- Safe while the previous API serves: it neither reads nor writes these. Locks: learn_labs is held ACCESS EXCLUSIVE for
-- the moment the columns are added (no default is computed, so no row is written). No lock is waited for over 5 s.
SET LOCAL lock_timeout = '5s';

ALTER TABLE learn_labs
  -- An id of core's LAB_TRACKS.
  ADD COLUMN track text CHECK (length(track) BETWEEN 1 AND 60),
  -- Its words in other languages are in translations, with the title's.
  ADD COLUMN skill text CHECK (length(skill) BETWEEN 1 AND 200),
  -- [{"file": "mandi.csv", "rows": 12000, "bytes": 556306, "columns": [{"name": "date", "what": "Day of sale"}], "note": "…"}]
  ADD COLUMN tables jsonb NOT NULL DEFAULT '[]' CHECK (jsonb_typeof(tables) = 'array');
