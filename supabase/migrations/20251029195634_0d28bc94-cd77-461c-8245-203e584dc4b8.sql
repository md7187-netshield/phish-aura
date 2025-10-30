-- Create scan_history table for storing phishing scan results
CREATE TABLE public.scan_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  url TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('safe', 'suspicious', 'malicious')),
  scanned_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL,
  threat_score INTEGER DEFAULT 0,
  details TEXT
);

-- Enable Row Level Security
ALTER TABLE public.scan_history ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anyone to read scan history (public access)
CREATE POLICY "Allow public read access" ON public.scan_history
  FOR SELECT USING (true);

-- Create policy to allow anyone to insert scan results
CREATE POLICY "Allow public insert access" ON public.scan_history
  FOR INSERT WITH CHECK (true);

-- Create index for faster queries on recent scans
CREATE INDEX idx_scan_history_scanned_at ON public.scan_history(scanned_at DESC);

-- Create index for status filtering
CREATE INDEX idx_scan_history_status ON public.scan_history(status);