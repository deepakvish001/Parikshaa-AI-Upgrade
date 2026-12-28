-- Code Studio's third part (docs/learn/WEB-STUDIO.md): web problems whose answer is a Node program, a code question in the
-- language `server`. They have a switch of their own, `serverStudio` of learn_settings (features; off until staff turn it
-- on), held here as 0123 holds `webStudio`: while it is off, a learner's scope reads no such problem, in any list, count,
-- search or page. It needs `webStudio` too, since they stand on Web Problems' page. Web problems themselves are as before.
--
-- Safe while the previous API serves: it never writes the language `server`, and has none to miss. Practice_problems is
-- held ACCESS EXCLUSIVE while a policy is made, and no lock is waited for over 5 s.
SET LOCAL lock_timeout = '5s';

CREATE POLICY practice_problems_server_switch ON practice_problems AS RESTRICTIVE FOR SELECT
  USING (question_language IS DISTINCT FROM 'server'
         OR current_setting('parikshaa.actor', true) IS DISTINCT FROM 'learner'
         OR (SELECT s.config -> 'features' ->> 'webStudio' = 'true' AND s.config -> 'features' ->> 'serverStudio' = 'true' FROM learn_settings s
              WHERE s.org_id = current_setting('parikshaa.org_id', true)));
