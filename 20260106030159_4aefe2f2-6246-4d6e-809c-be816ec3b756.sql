-- Create table for Schedule Free Consultation requests
CREATE TABLE public.schedule_free_consultation (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  industry TEXT,
  source TEXT DEFAULT 'website'
);

-- Enable RLS
ALTER TABLE public.schedule_free_consultation ENABLE ROW LEVEL SECURITY;

-- Allow public inserts
CREATE POLICY "Allow public inserts" ON public.schedule_free_consultation
  FOR INSERT WITH CHECK (true);

-- Deny public reads (protect PII)
CREATE POLICY "Deny public reads" ON public.schedule_free_consultation
  FOR SELECT USING (false);

-- Create table for Get Started / General signup requests  
CREATE TABLE public.get_started_requests (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  industry TEXT,
  question TEXT,
  source TEXT DEFAULT 'website'
);

-- Enable RLS
ALTER TABLE public.get_started_requests ENABLE ROW LEVEL SECURITY;

-- Allow public inserts
CREATE POLICY "Allow public inserts" ON public.get_started_requests
  FOR INSERT WITH CHECK (true);

-- Deny public reads
CREATE POLICY "Deny public reads" ON public.get_started_requests
  FOR SELECT USING (false);

-- Create table for Missed Call Text Back signups
CREATE TABLE public.missed_call_text_back_signups (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  phone_number TEXT NOT NULL,
  business_name TEXT,
  business_website TEXT,
  industry TEXT,
  service_area TEXT,
  appointment_booking TEXT,
  text_followup TEXT,
  additional_notes TEXT,
  greeting_text TEXT
);

-- Enable RLS
ALTER TABLE public.missed_call_text_back_signups ENABLE ROW LEVEL SECURITY;

-- Allow public inserts
CREATE POLICY "Allow public inserts" ON public.missed_call_text_back_signups
  FOR INSERT WITH CHECK (true);

-- Deny public reads
CREATE POLICY "Deny public reads" ON public.missed_call_text_back_signups
  FOR SELECT USING (false);

-- Create table for AI Receptionist signups
CREATE TABLE public.ai_receptionist_signups (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  phone_number TEXT NOT NULL,
  business_name TEXT,
  business_website TEXT,
  industry TEXT,
  service_area TEXT,
  appointment_booking TEXT,
  selected_plan TEXT,
  additional_notes TEXT,
  greeting_text TEXT
);

-- Enable RLS
ALTER TABLE public.ai_receptionist_signups ENABLE ROW LEVEL SECURITY;

-- Allow public inserts
CREATE POLICY "Allow public inserts" ON public.ai_receptionist_signups
  FOR INSERT WITH CHECK (true);

-- Deny public reads
CREATE POLICY "Deny public reads" ON public.ai_receptionist_signups
  FOR SELECT USING (false);

-- Create table for Custom Automations inquiries
CREATE TABLE public.custom_automations_inquiries (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  industry TEXT,
  question TEXT,
  source TEXT DEFAULT 'website'
);

-- Enable RLS
ALTER TABLE public.custom_automations_inquiries ENABLE ROW LEVEL SECURITY;

-- Allow public inserts
CREATE POLICY "Allow public inserts" ON public.custom_automations_inquiries
  FOR INSERT WITH CHECK (true);

-- Deny public reads
CREATE POLICY "Deny public reads" ON public.custom_automations_inquiries
  FOR SELECT USING (false);