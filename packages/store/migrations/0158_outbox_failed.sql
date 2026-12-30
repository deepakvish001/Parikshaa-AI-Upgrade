-- Messages given up on, by when they were last tried: the server's own watch asks for the last hour's every minute
-- (api/src/ops-watch.ts), and outbox_due_idx holds only what is still to send.
CREATE INDEX IF NOT EXISTS outbox_failed_idx ON outbox (send_after) WHERE status = 'failed';
