-- Hire: where a company is, how many people it has, and a short address for its careers page (docs/hire/lanes/L3.md).

CREATE TABLE hire_company_place (
  org_id     text        PRIMARY KEY REFERENCES organisations (id) ON DELETE CASCADE,
  city       text        NOT NULL DEFAULT '' CHECK (length(city) <= 80),
  people     integer     CHECK (people BETWEEN 1 AND 5000000),
  updated_at timestamptz NOT NULL
);
ALTER TABLE hire_company_place ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON hire_company_place AS RESTRICTIVE USING (org_id = current_setting('parikshaa.org_id', true)) WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY hire_company_place_staff ON hire_company_place USING (current_setting('parikshaa.actor', true) = 'staff') WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');
GRANT SELECT, INSERT, UPDATE ON hire_company_place TO parikshaa_app;

-- /careers/<address>. An address is one company's for good: it is never given to another, not after the company takes a new
-- one, and not after the company is gone (so no reference to organisations here). The app cannot change whose it is.
CREATE TABLE hire_addresses (
  address   text        PRIMARY KEY CHECK (length(address) BETWEEN 3 AND 40 AND address ~ '^[a-z][a-z0-9]*(-[a-z0-9]+)*$'),
  org_id    text        NOT NULL,
  current   boolean     NOT NULL DEFAULT true,
  chosen_at timestamptz NOT NULL
);
CREATE UNIQUE INDEX hire_addresses_current ON hire_addresses (org_id) WHERE current;
ALTER TABLE hire_addresses ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON hire_addresses AS RESTRICTIVE USING (org_id = current_setting('parikshaa.org_id', true)) WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY hire_addresses_staff ON hire_addresses USING (current_setting('parikshaa.actor', true) = 'staff') WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');
GRANT SELECT, INSERT, UPDATE (current) ON hire_addresses TO parikshaa_app;

-- Whose page an address opens, for anyone: only the company's public ID, which its page says too.
CREATE FUNCTION hire_company_at(p_address text) RETURNS text
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT o.public_id FROM public.hire_addresses a JOIN public.organisations o ON o.id = a.org_id WHERE a.address = p_address
$$;
REVOKE ALL ON FUNCTION hire_company_at(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION hire_company_at(text) TO parikshaa_app;
