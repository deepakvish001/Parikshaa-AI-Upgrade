-- How an AI interview ended (docs/HIRE-V2.md §10 B25; docs/hire/lanes/L4.md): its questions were done, its time ran out, or
-- the candidate finished it before either. A question they did not come to is then said to be not reached, and is never
-- held against them. Null: it has not ended, or ended before this was written down.
ALTER TABLE ai_interviews ADD COLUMN ended_by text CHECK (ended_by IN ('questions', 'time', 'candidate'));
