-- Update the webhook function to only POST for schedule_free_consultation table
CREATE OR REPLACE FUNCTION public.notify_webhook_on_signup()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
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

  -- Only send webhook for schedule_free_consultation table
  IF table_name = 'schedule_free_consultation' THEN
    PERFORM net.http_post(
      url := 'https://ryhno.app.n8n.cloud/webhook/lovable-signup',
      body := payload,
      headers := '{"Content-Type": "application/json"}'::jsonb
    );
  END IF;

  RETURN NEW;
END;
$$;