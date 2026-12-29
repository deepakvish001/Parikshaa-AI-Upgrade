-- An AI interview's marks count once a person has agreed to them or given their own (docs/HIRE-V2.md §10 B49), and what the
-- AI wished to ask about is in the interview's page, no longer a sign by itself.
UPDATE hire_round_results SET score = NULL WHERE detail->>'ratedBy' = 'ai' AND score IS NOT NULL;

-- A concern a person confirmed stays their word. Without the others, whoever has no sign left is checked afresh.
WITH kept AS (
  SELECT i.org_id, i.application_id,
         coalesce((SELECT jsonb_agg(r) FROM jsonb_array_elements(i.reasons) r WHERE r->>'code' <> 'ai_interview_concern' OR r->>'confirmedBy' IS NOT NULL), '[]'::jsonb) AS reasons
    FROM hire_integrity i
   WHERE i.reasons @> '[{"code": "ai_interview_concern"}]'
)
UPDATE hire_integrity i
   SET reasons = k.reasons,
       coverage = i.coverage - 'ai_interview',
       level = CASE WHEN i.level = 'review' AND NOT EXISTS (SELECT 1 FROM jsonb_array_elements(k.reasons) r WHERE r->>'severity' <> 'info') THEN 'not_checked' ELSE i.level END,
       score = CASE WHEN i.level = 'review' AND NOT EXISTS (SELECT 1 FROM jsonb_array_elements(k.reasons) r WHERE r->>'severity' <> 'info') THEN NULL ELSE i.score END
  FROM kept k
 WHERE i.org_id = k.org_id AND i.application_id = k.application_id;
