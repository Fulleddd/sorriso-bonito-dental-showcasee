CREATE TABLE public.booking_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  phone text NOT NULL,
  service text NOT NULL,
  preferred_date date,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX booking_requests_created_at_idx ON public.booking_requests (created_at DESC);
GRANT ALL ON public.booking_requests TO service_role;
ALTER TABLE public.booking_requests ENABLE ROW LEVEL SECURITY;