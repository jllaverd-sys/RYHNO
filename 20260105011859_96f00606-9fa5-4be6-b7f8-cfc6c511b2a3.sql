-- Create a table to store contact form inquiries
CREATE TABLE public.contact_inquiries (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  industry TEXT,
  question TEXT,
  form_type TEXT NOT NULL DEFAULT 'Schedule Free Consultation'
);

-- Enable RLS
ALTER TABLE public.contact_inquiries ENABLE ROW LEVEL SECURITY;

-- Allow public inserts (anyone can submit the contact form)
CREATE POLICY "Allow public inserts" ON public.contact_inquiries
  FOR INSERT WITH CHECK (true);

-- Deny public reads (protect PII)
CREATE POLICY "Deny public reads" ON public.contact_inquiries
  FOR SELECT USING (false);