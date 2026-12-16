-- A contest's Classroom level (docs/learn/CONTEST.md §6.1; owner, 16 Dec): students in one room, no camera. The
-- policy itself is the exam's (its new fields, startPin, shuffle and tabSwitchAutoSubmitAfter, live in its JSON and
-- need no column); only the preset's name is checked here.
ALTER TABLE exam_contests DROP CONSTRAINT IF EXISTS exam_contests_preset_check;
ALTER TABLE exam_contests ADD CONSTRAINT exam_contests_preset_check CHECK (preset IN ('standard', 'strict', 'maximum', 'classroom', 'custom'));
