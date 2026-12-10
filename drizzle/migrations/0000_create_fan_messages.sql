CREATE TABLE public.fan_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 2 AND 60),
  city text CHECK (city IS NULL OR char_length(city) <= 60),
  message text NOT NULL CHECK (char_length(message) BETWEEN 3 AND 400),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX fan_messages_created_at_idx ON public.fan_messages (created_at DESC);
GRANT SELECT, INSERT ON public.fan_messages TO anon, authenticated;
GRANT ALL ON public.fan_messages TO service_role;
ALTER TABLE public.fan_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read fan messages" ON public.fan_messages FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Anyone can post a fan message" ON public.fan_messages FOR INSERT TO anon, authenticated
  WITH CHECK (char_length(name) BETWEEN 2 AND 60 AND char_length(message) BETWEEN 3 AND 400);