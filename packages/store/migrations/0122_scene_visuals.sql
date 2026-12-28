-- The interactive picture under an ML problem's statement (docs/learn/ML-WEB-BUILD.md) as a live visual: a `scene`
-- (parikshaa.visual/scene@1) in content_visuals (0081), written when the item is published, as a dry run is.
--
-- kind takes 'scene'. locked_with takes 'statement': learners get it with the problem's statement, wherever that is
-- readable, not with the editorial. Only a scene may have that lock: a traced dry run is the solution, and stays behind
-- the editorial whatever writes it. 0081's content_visuals_lock_of_owner holds as it is: a lesson's visual is locked
-- with 'lesson', and nothing else is. A scene has up to 40 frames (SCENE_LIMITS, @parikshaa/core/scene): the longest
-- list of any of its control values; every other visual keeps its 20. Still staff only, by 0081's policies: a learner
-- gets one through the API.
--
-- Safe while the previous API serves: it writes neither the kind nor the lock, and each row it holds or writes passes.
-- content_visuals (some thousand small rows; the checks read no doc) is held ACCESS EXCLUSIVE while the checks are
-- swapped and read. No lock is waited for over 5 s.
SET LOCAL lock_timeout = '5s';

ALTER TABLE content_visuals
  DROP CONSTRAINT content_visuals_locked_with_check,
  DROP CONSTRAINT content_visuals_kind_check,
  DROP CONSTRAINT content_visuals_frames_check,
  ADD CONSTRAINT content_visuals_locked_with_check CHECK (locked_with IN ('editorial', 'lesson', 'statement')),
  ADD CONSTRAINT content_visuals_kind_check CHECK (kind IN ('dry-run', 'array', 'grid', 'tree', 'graph', 'table', 'scene')),
  ADD CONSTRAINT content_visuals_frames_check CHECK (frames BETWEEN 1 AND CASE WHEN kind = 'scene' THEN 40 ELSE 20 END),
  ADD CONSTRAINT content_visuals_statement_is_scene CHECK (locked_with <> 'statement' OR kind = 'scene');
