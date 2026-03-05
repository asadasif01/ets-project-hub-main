
-- Drop the handle_new_user function since we no longer have auth/profiles
DROP FUNCTION IF EXISTS public.handle_new_user() CASCADE;

-- Drop the update_updated_at_column function since settings handles its own timestamp
DROP FUNCTION IF EXISTS public.update_updated_at_column() CASCADE;
