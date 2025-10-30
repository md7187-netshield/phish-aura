-- Clear existing test data (no users exist yet)
DELETE FROM public.scan_history;

-- Add user_id column to scan_history table
ALTER TABLE public.scan_history 
ADD COLUMN user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL;

-- Drop existing public policies
DROP POLICY IF EXISTS "Allow public read access" ON public.scan_history;
DROP POLICY IF EXISTS "Allow public insert access" ON public.scan_history;

-- Create user-scoped RLS policies
CREATE POLICY "Users can view own scans"
ON public.scan_history 
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own scans"
ON public.scan_history 
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own scans"
ON public.scan_history 
FOR UPDATE
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own scans"
ON public.scan_history 
FOR DELETE
TO authenticated
USING (auth.uid() = user_id);