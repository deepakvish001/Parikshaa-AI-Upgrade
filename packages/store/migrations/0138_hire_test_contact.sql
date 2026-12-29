-- Hire: how to reach an applicant is kept with their application alone (docs/hire/lanes/L5.md D17). A job's test names them on
-- the exam's pages, and Hire's own mails tell them of it; the invitation needs no address of its own.
UPDATE invitations SET email = NULL, phone = NULL WHERE source ? 'hire' AND (email IS NOT NULL OR phone IS NOT NULL);
