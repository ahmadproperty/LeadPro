CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id),
  name TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  county TEXT,
  status TEXT DEFAULT 'UPLOADING',
  total_leads_found INT DEFAULT 0,
  leads_kept INT DEFAULT 0,
  leads_deleted INT DEFAULT 0,
  stage1_exported_at TIMESTAMPTZ,
  stage2_uploaded_at TIMESTAMPTZ,
  stage3_exported_at TIMESTAMPTZ,
  column_mapping JSONB,
  scoring_config JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE raw_violations (
  id BIGSERIAL PRIMARY KEY,
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  original_row JSONB,
  address_raw TEXT,
  violation_type TEXT,
  violation_date DATE,
  case_number TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE raw_appraisal (
  id BIGSERIAL PRIMARY KEY,
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  original_row JSONB,
  owner_name1 TEXT,
  owner_name2 TEXT,
  mailing_address TEXT,
  situs_address TEXT,
  market_value NUMERIC,
  property_details JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  street_address TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  zip_code TEXT NOT NULL,
  owner_name TEXT,
  mailing_address TEXT,
  skip_trace_confidence TEXT,
  skip_trace_reasoning TEXT,
  traced_name TEXT,
  traced_phone TEXT,
  violation_types TEXT[],
  violation_dates DATE[],
  violation_case_numbers TEXT[],
  total_violations INT DEFAULT 0,
  lead_score INT DEFAULT 0,
  score_breakdown JSONB,
  qualifying_status TEXT DEFAULT 'PENDING_REVIEW',
  market_value NUMERIC,
  property_details JSONB,
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_leads_project_status ON leads(project_id, qualifying_status);
CREATE INDEX idx_leads_score ON leads(project_id, lead_score DESC);

CREATE TABLE city_configs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  county TEXT,
  column_mapping JSONB,
  scoring_defaults JSONB,
  skip_trace_rule JSONB,
  address_cleaning_rules JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(city, state)
);
