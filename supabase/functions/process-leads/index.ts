import { serve } from "https://deno.land/std@0.177.0/http/server.ts"
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.6"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    const { project_id } = await req.json()
    if (!project_id) throw new Error("Missing project_id")

    // Update project status to PROCESSING
    await supabaseClient
      .from('projects')
      .update({ status: 'PROCESSING' })
      .eq('id', project_id)

    // Example naive logic to demonstrate processing pipeline
    // 1. Fetch raw violations and appraisals
    const { data: violations } = await supabaseClient
      .from('raw_violations')
      .select('*')
      .eq('project_id', project_id)
      
    const { data: appraisals } = await supabaseClient
      .from('raw_appraisal')
      .select('*')
      .eq('project_id', project_id)
      
    const { data: projectData } = await supabaseClient
      .from('projects')
      .select('scoring_config, city, state, zip_code')
      .eq('id', project_id)
      .single()

    const scoringConfig = projectData?.scoring_config || {}
    let leadsGenerated = 0;

    // Simple matching (Exact Match Pass 1 logic)
    if (violations && violations.length > 0) {
      for (const violation of violations) {
        // Very simplified matching for demonstration purposes. 
        // In a real app this would be a full Levenshtein pass or full text search
        const matchedAppraisal = appraisals?.find(a => {
          return a.situs_address?.toLowerCase().trim() === violation.address_raw?.toLowerCase().trim()
        })

        // Determine skip trace confidence
        let confidence = 'LOW';
        let reasoning = 'No owner found';
        
        if (matchedAppraisal) {
          if (matchedAppraisal.mailing_address?.toLowerCase().trim() === matchedAppraisal.situs_address?.toLowerCase().trim()) {
            confidence = 'HIGH';
            reasoning = 'Mailing address matches property address';
          } else {
            confidence = 'MEDIUM';
            reasoning = 'Mailing address differs from property address';
          }
        }

        // Apply scoring (naive implementation)
        let score = 0;
        const vType = violation.violation_type || '';
        for (const [key, val] of Object.entries(scoringConfig)) {
          if (vType.toLowerCase().includes(key.toLowerCase())) {
            score += Number(val) || 0;
          }
        }
        
        // Qualification Threshold
        const threshold = scoringConfig.threshold || 5;
        if (score >= threshold) {
          leadsGenerated++;
          // Insert into leads
          await supabaseClient.from('leads').insert({
            project_id,
            street_address: violation.address_raw || 'Unknown',
            city: projectData?.city || '',
            state: projectData?.state || '',
            zip_code: violation.zip_code || '', // Assuming zip comes from somewhere
            owner_name: matchedAppraisal?.owner_name1 || null,
            mailing_address: matchedAppraisal?.mailing_address || null,
            skip_trace_confidence: confidence,
            skip_trace_reasoning: reasoning,
            violation_types: [vType],
            violation_dates: violation.violation_date ? [violation.violation_date] : [],
            violation_case_numbers: violation.case_number ? [violation.case_number] : [],
            total_violations: 1,
            lead_score: score,
            score_breakdown: { [vType]: score },
            qualifying_status: 'PENDING_REVIEW',
            market_value: matchedAppraisal?.market_value || null,
          })
        }
      }
    }

    // Mark as REVIEW_READY
    await supabaseClient
      .from('projects')
      .update({ 
        status: 'REVIEW_READY',
        total_leads_found: leadsGenerated
      })
      .eq('id', project_id)

    return new Response(JSON.stringify({ success: true, leadsGenerated }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    })

  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 400,
    })
  }
})
