-- Create table for missed call agent setup requests
CREATE TABLE public.missed_call_agent_requests (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  phone_number TEXT NOT NULL,
  business_name TEXT,
  business_website TEXT,
  industry TEXT,
  service_area TEXT,
  appointment_booking TEXT,
  text_followup TEXT,
  additional_notes TEXT,
  greeting_text TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.missed_call_agent_requests ENABLE ROW LEVEL SECURITY;

-- Create policy to allow inserts from anyone (no auth required)
CREATE POLICY "Allow public inserts" 
ON public.missed_call_agent_requests 
FOR INSERT 
WITH CHECK (true);

-- Create policy to prevent public reads (admin only via service role)
CREATE POLICY "Deny public reads" 
ON public.missed_call_agent_requests 
FOR SELECT 
USING (false);