CREATE TABLE public.dose_schedules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  medicine text NOT NULL,
  dose_time time NOT NULL,
  meal text NOT NULL DEFAULT 'بعد الأكل',
  reminder_name text NOT NULL DEFAULT '',
  enabled boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX dose_schedules_user_id_idx ON public.dose_schedules (user_id);
ALTER TABLE public.dose_schedules ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users manage their own dose schedules"
ON public.dose_schedules FOR ALL TO authenticated
USING ((select auth.uid()) = user_id)
WITH CHECK ((select auth.uid()) = user_id);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.dose_schedules TO authenticated;