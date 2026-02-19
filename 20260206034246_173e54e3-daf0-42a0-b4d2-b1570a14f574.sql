-- Enable pg_net extension for HTTP requests from database
CREATE EXTENSION IF NOT EXISTS pg_net WITH SCHEMA extensions;

-- Create a function that sends webhook notifications
CREATE OR REPLACE FUNCTION public.notify_webhook_on_signup()
RETURNS TRIGGER AS $$
DECLARE
  payload jsonb;
  table_name text;
BEGIN
  -- Build payload with table name and full row data
  table_name := TG_TABLE_NAME;
  payload := jsonb_build_object(
    'table', table_name,
    'event', 'INSERT',
    'timestamp', now(),
    'record', row_to_json(NEW)::jsonb
  );

  -- Send HTTP POST to n8n webhook
  PERFORM net.http_post(
    url := 'https://ryhno.app.n8n.cloud/webhook-test/lovable-signup',
    body := payload,
    headers := '{"Content-Type": "application/json"}'::jsonb
  );

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Create triggers for all signup/lead tables

-- 1. get_started_requests
DROP TRIGGER IF EXISTS webhook_get_started_requests ON public.get_started_requests;
CREATE TRIGGER webhook_get_started_requests
  AFTER INSERT ON public.get_started_requests
  FOR EACH ROW
  EXECUTE FUNCTION public.notify_webhook_on_signup();

-- 2. schedule_free_consultation
DROP TRIGGER IF EXISTS webhook_schedule_free_consultation ON public.schedule_free_consultation;
CREATE TRIGGER webhook_schedule_free_consultation
  AFTER INSERT ON public.schedule_free_consultation
  FOR EACH ROW
  EXECUTE FUNCTION public.notify_webhook_on_signup();

-- 3. ai_receptionist_signups
DROP TRIGGER IF EXISTS webhook_ai_receptionist_signups ON public.ai_receptionist_signups;
CREATE TRIGGER webhook_ai_receptionist_signups
  AFTER INSERT ON public.ai_receptionist_signups
  FOR EACH ROW
  EXECUTE FUNCTION public.notify_webhook_on_signup();

-- 4. custom_automations_inquiries
DROP TRIGGER IF EXISTS webhook_custom_automations_inquiries ON public.custom_automations_inquiries;
CREATE TRIGGER webhook_custom_automations_inquiries
  AFTER INSERT ON public.custom_automations_inquiries
  FOR EACH ROW
  EXECUTE FUNCTION public.notify_webhook_on_signup();

-- 5. missed_call_agent_requests
DROP TRIGGER IF EXISTS webhook_missed_call_agent_requests ON public.missed_call_agent_requests;
CREATE TRIGGER webhook_missed_call_agent_requests
  AFTER INSERT ON public.missed_call_agent_requests
  FOR EACH ROW
  EXECUTE FUNCTION public.notify_webhook_on_signup();

-- 6. missed_call_text_back_signups
DROP TRIGGER IF EXISTS webhook_missed_call_text_back_signups ON public.missed_call_text_back_signups;
CREATE TRIGGER webhook_missed_call_text_back_signups
  AFTER INSERT ON public.missed_call_text_back_signups
  FOR EACH ROW
  EXECUTE FUNCTION public.notify_webhook_on_signup();

-- 7. contact_inquiries
DROP TRIGGER IF EXISTS webhook_contact_inquiries ON public.contact_inquiries;
CREATE TRIGGER webhook_contact_inquiries
  AFTER INSERT ON public.contact_inquiries
  FOR EACH ROW
  EXECUTE FUNCTION public.notify_webhook_on_signup();