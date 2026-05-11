
CREATE TABLE public.job_vacancies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  country text NOT NULL,
  title text NOT NULL,
  location text NOT NULL,
  type text NOT NULL,
  category text NOT NULL,
  salary text NOT NULL,
  positions integer NOT NULL DEFAULT 1,
  description text NOT NULL,
  requirements text[] NOT NULL DEFAULT '{}',
  active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.job_vacancies ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active vacancies"
  ON public.job_vacancies FOR SELECT
  USING (active = true OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can insert vacancies"
  ON public.job_vacancies FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update vacancies"
  ON public.job_vacancies FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete vacancies"
  ON public.job_vacancies FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER update_job_vacancies_updated_at
  BEFORE UPDATE ON public.job_vacancies
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE INDEX idx_job_vacancies_country ON public.job_vacancies(country);
CREATE INDEX idx_job_vacancies_active ON public.job_vacancies(active);

INSERT INTO public.job_vacancies (country, title, location, type, category, salary, positions, description, requirements) VALUES
('Romania','Construction Workers','Bucharest, Romania','Full-time','Semi-Skilled','€1,200 - €1,800/month',25,'Experienced construction workers needed for residential and commercial building projects.', ARRAY['Construction experience','Physical fitness','Team player','Safety awareness']),
('Romania','Factory Workers','Cluj-Napoca, Romania','Full-time','Semi-Skilled','€1,000 - €1,400/month',40,'Factory workers for automotive parts manufacturing facility.', ARRAY['Manufacturing experience preferred','Attention to detail','Shift work flexibility','Quality focus']),
('Romania','Warehouse Staff','Timișoara, Romania','Full-time','Unskilled','€900 - €1,200/month',30,'Warehouse personnel for logistics and distribution center operations.', ARRAY['Physical stamina','Basic organizational skills','Punctuality','Team collaboration']),
('Croatia','Hotel Staff','Dubrovnik, Croatia','Seasonal','Semi-Skilled','€1,100 - €1,600/month',20,'Hotel and hospitality staff for luxury resort operations during tourist season.', ARRAY['Hospitality experience','Customer service skills','English proficiency','Professional attitude']),
('Croatia','Restaurant Workers','Zagreb, Croatia','Full-time','Skilled','€1,300 - €1,900/month',15,'Skilled restaurant staff including chefs, cooks, and kitchen assistants.', ARRAY['Culinary skills','Food safety knowledge','Experience in commercial kitchen','Team coordination']),
('Croatia','Cleaners','Split, Croatia','Part-time','Unskilled','€800 - €1,100/month',18,'Cleaning staff for hotels and commercial buildings.', ARRAY['Attention to detail','Reliability','Physical fitness','Time management']),
('Cyprus','Healthcare Assistants','Nicosia, Cyprus','Full-time','Skilled','€1,400 - €2,000/month',12,'Healthcare assistants for private clinics and elderly care facilities.', ARRAY['Healthcare certification','Patient care experience','Compassionate nature','English fluency']),
('Cyprus','Agriculture Workers','Limassol, Cyprus','Seasonal','Unskilled','€900 - €1,300/month',35,'Agricultural workers for fruit harvesting and farm operations.', ARRAY['Physical endurance','Outdoor work capability','Flexibility','Team work']),
('Cyprus','Drivers','Larnaca, Cyprus','Full-time','Skilled','€1,500 - €2,100/month',10,'Professional drivers for logistics and transportation services.', ARRAY['Valid driving license','Clean driving record','Navigation skills','Customer service']),
('Canada','IT Support Technicians','Toronto, Canada','Full-time','Skilled','CAD $45,000 - $65,000/year',8,'IT support technicians for corporate technology infrastructure.', ARRAY['IT certification','Technical troubleshooting','Customer support experience','English proficiency']),
('Canada','Construction Laborers','Vancouver, Canada','Full-time','Semi-Skilled','CAD $35,000 - $50,000/year',22,'Construction laborers for residential development projects.', ARRAY['Construction experience','Safety training','Physical fitness','Reliability']),
('Canada','Warehouse Supervisors','Calgary, Canada','Full-time','Skilled','CAD $50,000 - $70,000/year',6,'Experienced warehouse supervisors for distribution operations.', ARRAY['Supervisory experience','Inventory management','Leadership skills','Logistics knowledge']),
('USA','Software Engineers','San Francisco, USA','Full-time','Skilled','$90,000 - $140,000/year',5,'Software engineers for tech startup development teams.', ARRAY['Bachelor''s degree in CS','Programming expertise','Agile experience','Problem-solving skills']),
('USA','Nurses','New York, USA','Full-time','Skilled','$70,000 - $95,000/year',15,'Registered nurses for hospitals and healthcare facilities.', ARRAY['Nursing degree','RN license','Clinical experience','Patient care skills']),
('USA','Manufacturing Operators','Chicago, USA','Full-time','Semi-Skilled','$35,000 - $50,000/year',28,'Manufacturing machine operators for production facilities.', ARRAY['Manufacturing experience','Machine operation','Safety compliance','Quality focus']),
('Ireland','Senior QA Analyst','Dublin, Ireland','Full-time','Skilled','€50,000 - €70,000/year',8,'Senior QA Analyst for software testing and quality assurance in tech companies.', ARRAY['QA certification','Test automation experience','Agile methodology','Attention to detail']),
('Ireland','Registered Nurses','Cork, Ireland','Full-time','Skilled','€35,000 - €50,000/year',20,'Registered nurses for hospitals and healthcare facilities across Ireland.', ARRAY['Nursing degree','NMBI registration','Clinical experience','Compassionate care']),
('Ireland','Dental Assistants','Galway, Ireland','Full-time','Skilled','€28,000 - €38,000/year',12,'Dental assistants for private dental clinics and healthcare centers.', ARRAY['Dental assistant certification','Patient care skills','Sterilization knowledge','Professional manner']),
('Bulgaria','Hotel Staff','Sofia, Bulgaria','Full-time','Semi-Skilled','€900 - €1,400/month',18,'Hotel and hospitality workers for hotels and resorts in Sofia and the Black Sea coast.', ARRAY['Hospitality experience','English proficiency','Customer service skills','Professional attitude']),
('Bulgaria','Construction Workers','Plovdiv, Bulgaria','Full-time','Semi-Skilled','€850 - €1,300/month',25,'Construction workers for residential and infrastructure projects across Bulgaria.', ARRAY['Construction experience','Physical fitness','Safety awareness','Team player']),
('Bulgaria','Factory Operators','Varna, Bulgaria','Full-time','Semi-Skilled','€800 - €1,200/month',30,'Factory operators for manufacturing and assembly plants in Varna.', ARRAY['Manufacturing experience preferred','Attention to detail','Shift flexibility','Quality focus']),
('Bulgaria','Agricultural Workers','Burgas, Bulgaria','Seasonal','Unskilled','€750 - €1,100/month',40,'Seasonal agricultural workers for crop harvesting and farm operations.', ARRAY['Physical endurance','Outdoor work capability','Reliability','Team work']);
