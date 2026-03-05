
-- Add address and phone to profiles
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS phone text;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS address text;

-- Create project_orders table
CREATE TABLE IF NOT EXISTS public.project_orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  email text NOT NULL,
  phone text,
  address text,
  notes text,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.project_orders ENABLE ROW LEVEL SECURITY;

-- Users can view their own orders
CREATE POLICY "Users can view own orders" ON public.project_orders
  FOR SELECT USING (auth.uid() = user_id OR public.has_role(auth.uid(), 'admin'));

-- Users can insert their own orders  
CREATE POLICY "Users can insert own orders" ON public.project_orders
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Admin can update orders
CREATE POLICY "Admins can update orders" ON public.project_orders
  FOR UPDATE USING (public.has_role(auth.uid(), 'admin'));

-- Admin can delete orders
CREATE POLICY "Admins can delete orders" ON public.project_orders
  FOR DELETE USING (public.has_role(auth.uid(), 'admin'));

-- Create inquiry_replies table
CREATE TABLE IF NOT EXISTS public.inquiry_replies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  inquiry_id uuid NOT NULL REFERENCES public.inquiries(id) ON DELETE CASCADE,
  admin_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.inquiry_replies ENABLE ROW LEVEL SECURITY;

-- Admin can do everything on replies
CREATE POLICY "Admins can manage replies" ON public.inquiry_replies
  FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Users can view replies to their inquiries (by matching email)
CREATE POLICY "Users can view replies to own inquiries" ON public.inquiry_replies
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.inquiries i 
      JOIN public.profiles p ON p.user_id = auth.uid()
      WHERE i.id = inquiry_replies.inquiry_id
    )
  );

-- Add user_id column to inquiries so logged-in users can track their inquiries
ALTER TABLE public.inquiries ADD COLUMN IF NOT EXISTS user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL;

-- Policy: Users can view their own inquiries
CREATE POLICY "Users can view own inquiries" ON public.inquiries
  FOR SELECT USING (auth.uid() = user_id);

-- Add updated_at trigger
CREATE TRIGGER update_project_orders_updated_at
  BEFORE UPDATE ON public.project_orders
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Enable realtime for inquiry_replies
ALTER PUBLICATION supabase_realtime ADD TABLE public.inquiry_replies;
ALTER PUBLICATION supabase_realtime ADD TABLE public.project_orders;
