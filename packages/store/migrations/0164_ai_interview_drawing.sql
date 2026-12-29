-- What a candidate drew with an answer in an AI interview (docs/hire/lanes/L4.md): boxes, arrows and lines, sealed like
-- their words, and in the turn's hash with them.
ALTER TABLE ai_interview_turns ADD COLUMN drawing text CHECK (char_length(drawing) <= 140000);
