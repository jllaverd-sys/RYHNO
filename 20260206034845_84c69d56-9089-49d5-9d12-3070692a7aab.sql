-- Update the webhook function to use the correct test URL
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

  -- Send HTTP POST to n8n webhook (test endpoint)
  PERFORM net.http_post(
    url := 'https://ryhno.app.n8n.cloud/webhook-test/lovable-signup',
    body := payload,
    headers := '{"Content-Type": "application/json"}'::jsonb
  );

  RETURN NEW;
END;
$$;