-- Hire: Parikshaa's operator frees a careers address (docs/hire/lanes/L5.md D19), so that it can go to the company whose
-- name it is. It opens nothing from then on, and is anyone's to pick by the usual rules.
--
-- The app cannot delete an address: only this can, for the operator, and never the present one of a company that is
-- verified and not suspended: that company is moved to another first.
CREATE FUNCTION hire_free_address(p_address text, p_org text) RETURNS text
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  sound boolean;
  present boolean;
BEGIN
  IF current_setting('parikshaa.actor', true) IS DISTINCT FROM 'operator' THEN
    RAISE EXCEPTION 'hire_free_address: only Parikshaa''s operator';
  END IF;
  -- Held until the end: the company is not verified or opened again in between.
  SELECT o.verified_at IS NOT NULL AND o.suspended_at IS NULL INTO sound FROM public.organisations o WHERE o.id = p_org FOR SHARE;
  SELECT a.current INTO present FROM public.hire_addresses a WHERE a.address = p_address AND a.org_id = p_org FOR UPDATE;
  IF NOT FOUND THEN
    RETURN 'not_theirs';
  END IF;
  IF present AND sound THEN
    RETURN 'in_use';
  END IF;
  DELETE FROM public.hire_addresses a WHERE a.address = p_address AND a.org_id = p_org;
  RETURN 'freed';
END $$;
REVOKE ALL ON FUNCTION hire_free_address(text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION hire_free_address(text, text) TO parikshaa_app;
