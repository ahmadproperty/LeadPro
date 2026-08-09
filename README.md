# LeadPro – Universal Off-Market Lead Engine

LeadPro is a multi-city, multi-project off-market property lead engine. Users upload raw code violation files and property appraisal files manually, which are then processed, matched, and scored to present qualified leads in an interactive dashboard for skip-tracing export.

## Tech Stack
- Frontend: React (Vite) + Tailwind CSS + shadcn/ui
- Backend: Supabase (PostgreSQL + Edge Functions)
- Hosting: Netlify (Frontend) + Supabase (Backend)

## Setup Instructions

### 1. Supabase Setup
- Create a new project in [Supabase](https://supabase.com).
- Run the SQL migration located at `supabase/migrations/20260809000000_initial_schema.sql` in your Supabase SQL Editor to set up the database schema.
- Deploy the Edge Function:
  ```bash
  supabase functions deploy process-leads
  ```

### 2. Frontend Setup
- Clone the repository.
- Run `npm install` to install dependencies.
- Create a `.env` file in the root directory and add your Supabase keys:
  ```env
  VITE_SUPABASE_URL=your_supabase_project_url
  VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
  ```
- Run `npm run dev` to start the local development server.

### 3. Netlify Deployment
- Connect your GitHub repository to Netlify.
- The `netlify.toml` file is already configured for deployment (`npm run build` and `dist` directory).
- Set the `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` environment variables in your Netlify site settings.
