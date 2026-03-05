
-- Drop all unnecessary tables
DROP TABLE IF EXISTS public.inquiry_replies CASCADE;
DROP TABLE IF EXISTS public.project_orders CASCADE;
DROP TABLE IF EXISTS public.inquiries CASCADE;
DROP TABLE IF EXISTS public.blog_posts CASCADE;
DROP TABLE IF EXISTS public.projects CASCADE;
DROP TABLE IF EXISTS public.services CASCADE;
DROP TABLE IF EXISTS public.testimonials CASCADE;
DROP TABLE IF EXISTS public.team_members CASCADE;
DROP TABLE IF EXISTS public.profiles CASCADE;
DROP TABLE IF EXISTS public.user_roles CASCADE;
DROP TABLE IF EXISTS public.categories CASCADE;

-- Drop the enum types
DROP TYPE IF EXISTS public.app_role CASCADE;
DROP TYPE IF EXISTS public.inquiry_status CASCADE;

-- Drop the has_role function
DROP FUNCTION IF EXISTS public.has_role CASCADE;

-- Keep settings table but clear and seed it
DELETE FROM public.settings;

INSERT INTO public.settings (key, value) VALUES
  ('contact_email', '"info@etsrenovation.com"'),
  ('whatsapp_number', '"+15551234567"'),
  ('company_phone', '"+15551234567"'),
  ('company_address', '"123 Renovation Street, Suite 100, New York, NY 10001"');

-- Make settings readable by everyone (no auth needed)
DROP POLICY IF EXISTS "Settings are viewable by everyone" ON public.settings;
CREATE POLICY "Settings are viewable by everyone" ON public.settings FOR SELECT TO anon, authenticated USING (true);
