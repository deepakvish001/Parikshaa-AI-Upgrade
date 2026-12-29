-- Hire: a careers address passes for nobody else (docs/hire/lanes/L5.md D18).

-- How a name or an address looks at a glance: without its dashes, spaces and case, and with the signs that pass for a letter
-- read as that letter. The same rule as `looksOf` (api hire-place.ts).
CREATE FUNCTION hire_looks(p_text text) RETURNS text
LANGUAGE sql IMMUTABLE SET search_path = '' AS $$
  SELECT replace(replace(translate(regexp_replace(lower(p_text), '[^a-z0-9]', '', 'g'), '01l34578', 'oiieastb'), 'rn', 'm'), 'vv', 'w')
$$;

-- Whether a company may take an address: no other company has or had one that looks the same, and it is not the name of
-- another company Parikshaa has verified, unless it is this one's own name too. Says yes or no, never whose it is.
CREATE FUNCTION hire_address_free(p_address text, p_org text) RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  WITH named AS (
    SELECT o.id, o.verified_at, public.hire_looks(regexp_replace(lower(o.name), '\m(private|pvt|limited|ltd|llp|inc|corp|corporation)\M', '', 'g')) AS looks FROM public.organisations o
  )
  SELECT NOT EXISTS (SELECT 1 FROM public.hire_addresses a WHERE a.org_id <> p_org AND public.hire_looks(a.address) = public.hire_looks(p_address))
     AND (EXISTS (SELECT 1 FROM named n WHERE n.id = p_org AND n.looks = public.hire_looks(p_address))
          OR NOT EXISTS (SELECT 1 FROM named n WHERE n.id <> p_org AND n.verified_at IS NOT NULL AND n.looks = public.hire_looks(p_address)))
$$;
REVOKE ALL ON FUNCTION hire_address_free(text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION hire_address_free(text, text) TO parikshaa_app;

-- An address opens while Parikshaa stands by whose it is: only a verified company may take one, and it closes, never to be
-- another's, while the company is not verified.
CREATE OR REPLACE FUNCTION hire_company_at(p_address text) RETURNS text
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT o.public_id FROM public.hire_addresses a JOIN public.organisations o ON o.id = a.org_id WHERE a.address = p_address AND o.verified_at IS NOT NULL
$$;
