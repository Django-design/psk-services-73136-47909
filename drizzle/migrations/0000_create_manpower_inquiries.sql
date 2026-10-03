CREATE TABLE public.manpower_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  industry text NOT NULL,
  skill_tier text NOT NULL,
  headcount text NOT NULL,
  timeline text NOT NULL,
  destination_country text NOT NULL,
  company_name text NOT NULL,
  contact_name text NOT NULL,
  email text NOT NULL,
  phone text,
  message text,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT mi_len CHECK (char_length(company_name) <= 200 AND char_length(contact_name) <= 120 AND char_length(email) <= 255 AND char_length(coalesce(phone,'')) <= 40 AND char_length(coalesce(message,'')) <= 2000)
);
GRANT INSERT ON public.manpower_inquiries TO anon, authenticated;
GRANT SELECT ON public.manpower_inquiries TO authenticated;
GRANT ALL ON public.manpower_inquiries TO service_role;
ALTER TABLE public.manpower_inquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit inquiries" ON public.manpower_inquiries FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Admins can view inquiries" ON public.manpower_inquiries FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));