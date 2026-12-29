-- "Email me the link" (docs/HIRE-V2.md §10 P12): how many a candidate had mailed to their own address on the last day they
-- asked, so that a few a day is all there are. Nothing else of the mail is kept.
ALTER TABLE candidate_accounts
  ADD COLUMN link_mail_day date,
  ADD COLUMN link_mails    integer NOT NULL DEFAULT 0 CHECK (link_mails >= 0);
