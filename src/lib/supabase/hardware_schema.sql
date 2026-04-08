-- 1. Create the hardware table matching our frontend Typescript Interface
CREATE TABLE hardware (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  type TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'safe',
  "lastChecked" TEXT NOT NULL,
  location TEXT NOT NULL,
  "ipAddress" TEXT,
  "macAddress" TEXT NOT NULL
);

-- 2. Optional: Set up Row Level Security (RLS) if you are enforcing security policies.
-- If this is an internal admin dash, you can temporarily disable RLS or allow all access for authenticated users.
ALTER TABLE hardware ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all actions for authenticated users" 
ON hardware FOR ALL 
TO authenticated 
USING (true) 
WITH CHECK (true);

-- 3. Enable Realtime subscriptions if you want multiple admins to see edits syncing instantly
ALTER PUBLICATION supabase_realtime ADD TABLE hardware;
