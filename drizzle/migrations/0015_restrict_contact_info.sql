DROP POLICY IF EXISTS "Anyone can view contact info" ON public.contact_info;
CREATE POLICY "Admins can view contact info" ON public.contact_info FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'::app_role));

CREATE OR REPLACE FUNCTION public.get_public_contact_info()
RETURNS TABLE(email text, whatsapp text, linkedin_url text, instagram_url text, youtube_url text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT email, whatsapp, linkedin_url, instagram_url, youtube_url FROM public.contact_info LIMIT 1 $$;
REVOKE EXECUTE ON FUNCTION public.get_public_contact_info() FROM public;
GRANT EXECUTE ON FUNCTION public.get_public_contact_info() TO anon, authenticated, service_role;