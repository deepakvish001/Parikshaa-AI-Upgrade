-- Hire: one public list of every company's open jobs, "Find a job" (docs/HIRE-V2.md §10 B48).

-- A company may keep a job off the list; its link works all the same.
ALTER TABLE hire_jobs ADD COLUMN listed boolean NOT NULL DEFAULT true;
CREATE INDEX hire_jobs_listed_idx ON hire_jobs (published_at DESC, public_code) WHERE status = 'open' AND listed AND taken_down_at IS NULL;

-- Read across companies, which no scope may do for itself: so a function that gives only what each job's own public page
-- says, and only jobs whoever asks could open and apply to now. The company is one Parikshaa has checked, and not
-- suspended; the job open, listed, never taken down, not past its last day (India's), and not full. Pay only where the
-- company shows it. p_words: each is somewhere in the title, the company, the place or the skills. p_skills: each is one of
-- the skills, whole. p_years: experience the job takes. A page asks for one more than it shows, to know if more follow.
CREATE FUNCTION hire_find_jobs(p_words text[], p_place text, p_mode text, p_years integer, p_skills text[], p_today date, p_limit integer, p_offset integer)
RETURNS TABLE (company text, company_id text, code text, title text, location text, work_mode text, employment text, exp_min integer, exp_max integer,
               ctc_min_lpa float8, ctc_max_lpa float8, show_ctc boolean, openings integer, skills text[], apply_by text, published_at timestamptz)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT o.name, o.public_id, j.public_code, j.title, j.location, j.work_mode, j.employment, j.exp_min, j.exp_max,
         CASE WHEN j.show_ctc THEN j.ctc_min_lpa::float8 END, CASE WHEN j.show_ctc THEN j.ctc_max_lpa::float8 END, j.show_ctc,
         j.openings, j.skills_must, to_char(j.apply_by, 'YYYY-MM-DD'), j.published_at
    FROM public.hire_jobs j JOIN public.organisations o ON o.id = j.org_id
   WHERE j.status = 'open' AND j.listed AND j.taken_down_at IS NULL AND j.public_code IS NOT NULL
     AND o.verified_at IS NOT NULL AND o.suspended_at IS NULL
     AND (j.apply_by IS NULL OR j.apply_by >= p_today)
     AND (p_mode IS NULL OR j.work_mode = p_mode)
     AND (p_place IS NULL OR strpos(lower(j.location), lower(p_place)) > 0)
     AND (p_years IS NULL OR (j.exp_min <= p_years AND (j.exp_max IS NULL OR j.exp_max >= p_years)))
     AND NOT EXISTS (SELECT 1 FROM unnest(p_words) w
                      WHERE strpos(lower(concat_ws(' ', j.title, o.name, j.location, array_to_string(j.skills_must || j.skills_nice, ' '))), lower(w)) = 0)
     AND NOT EXISTS (SELECT 1 FROM unnest(p_skills) s
                      WHERE NOT EXISTS (SELECT 1 FROM unnest(j.skills_must || j.skills_nice) k WHERE lower(k) = lower(s)))
     AND (j.max_applicants IS NULL
          OR j.max_applicants > (SELECT count(*) FROM public.hire_applications a WHERE a.org_id = j.org_id AND a.job_id = j.id AND a.status NOT IN ('invited', 'not_claimed')))
   ORDER BY j.published_at DESC, j.public_code, o.public_id
   LIMIT least(greatest(p_limit, 0), 51) OFFSET greatest(p_offset, 0)
$$;
REVOKE ALL ON FUNCTION hire_find_jobs(text[], text, text, integer, text[], date, integer, integer) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION hire_find_jobs(text[], text, text, integer, text[], date, integer, integer) TO parikshaa_app;
