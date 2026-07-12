from fastapi import APIRouter, HTTPException, Depends, status
from bson import ObjectId
from datetime import datetime, timezone
import logging

from app.db.mongo import get_database
from app.routes.auth import get_current_user
from app.services.llm_client import llm_client
from app.models.linkedin import LinkedInOptimizeRequest

router = APIRouter(tags=["LinkedIn Optimizer"])
logger = logging.getLogger("careercraft.linkedin")


def _format_experience(raw) -> str:
    """Normalize experience_optimized from LLM — handles both plain text
    and structured list-of-dicts that the LLM sometimes returns."""
    if isinstance(raw, str):
        return raw.strip()
    if isinstance(raw, list):
        blocks = []
        for entry in raw:
            if isinstance(entry, dict):
                title = entry.get("title", "")
                company = entry.get("company", "")
                dates = entry.get("dates", "")
                location = entry.get("location", "")
                header_parts = [p for p in [title, company] if p]
                header = " | ".join(header_parts)
                meta_parts = [p for p in [dates, location] if p]
                meta = " · ".join(meta_parts)
                lines = []
                if header:
                    lines.append(header)
                if meta:
                    lines.append(meta)
                bullets = entry.get("bullet_points", []) or entry.get("bullets", [])
                if isinstance(bullets, list):
                    for bp in bullets:
                        lines.append(f"  • {str(bp).strip()}")
                elif isinstance(bullets, str):
                    lines.append(f"  • {bullets.strip()}")
                # Fallback: if no bullets, check for a 'description' field
                desc = entry.get("description", "")
                if desc and not bullets:
                    lines.append(f"  {str(desc).strip()}")
                blocks.append("\n".join(lines))
            elif isinstance(entry, str):
                blocks.append(entry.strip())
        return "\n\n".join(blocks)
    return str(raw).strip()


@router.post("/optimize")
async def optimize_linkedin(
    request: LinkedInOptimizeRequest,
    current_user: dict = Depends(get_current_user),
    db=Depends(get_database),
):
    """
    Optimize a LinkedIn profile (headline, about, experience) against a
    parsed Job Description.  Returns rewritten sections with injected
    keywords and actionable tips.
    """

    # ── Validate & fetch the target JD ──────────────────────────────
    if not ObjectId.is_valid(request.job_id):
        raise HTTPException(status_code=400, detail="Invalid Job ID")

    job = await db["jobs"].find_one({"_id": ObjectId(request.job_id)})
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")

    job_title = job.get("title", "the role")
    company = job.get("company", "the company")
    job_desc = job.get("description", "")[:1500]
    required_skills = ", ".join(job.get("required_skills", []))

    # ── Ensure at least one section was provided ────────────────────
    if not request.headline and not request.about and not request.experience:
        raise HTTPException(
            status_code=400,
            detail="Please provide at least one LinkedIn section (headline, about, or experience).",
        )

    # ── Build the optimisation prompt ──────────────────────────────
    prompt = f"""You are an expert LinkedIn profile optimiser and career strategist.

TARGET ROLE: {job_title} at {company}
KEY SKILLS REQUIRED: {required_skills}

JOB DESCRIPTION EXCERPT:
{job_desc}

--- CANDIDATE'S CURRENT LINKEDIN PROFILE ---

HEADLINE: \"\"\"{request.headline or '(not provided)'}\"\"\"

ABOUT SECTION: \"\"\"{request.about or '(not provided)'}\"\"\"

EXPERIENCE SECTION: \"\"\"{request.experience or '(not provided)'}\"\"\"

--- YOUR TASK ---

Rewrite / improve each provided section so the candidate's profile is
optimised for the target role.  Follow these rules:

1. **Headline** – Always suggest 3 punchy alternative headlines (max 120 chars
   each) that incorporate role-relevant keywords from the JD.
2. **About section** – If the about section was provided, rewrite it to:
   • Naturally weave in the most important keywords from the JD
   • Open with a strong hook
   • Keep it under 300 words
   • Maintain the candidate's authentic voice
   If the about section was NOT provided (empty or "(not provided)"), generate
   a compelling one from scratch based on the target role and any experience
   text supplied.
   ALWAYS populate "about_optimized" with a non-empty string.
3. **Experience section** – If the experience section was provided, rewrite
   each bullet point / paragraph to:
   • Start with strong action verbs
   • Quantify impact where possible (suggest plausible metrics if none given)
   • Inject JD keywords naturally
   If the experience section was NOT provided (empty or "(not provided)"),
   set "experience_optimized" to an empty string "" and
   "experience_keywords_added" to an empty array [].
4. **Keywords added** – For each rewritten section, list the JD keywords
   you injected that were missing from the original.
5. **General tips** – Provide 3-5 short, actionable tips for the overall
   LinkedIn profile (e.g. skills endorsements, certifications, featured
   section ideas).

IMPORTANT: Never echo back "(not provided)" in any field. Use empty string ""
 for sections you are skipping.

Return STRICT JSON (no markdown, no code fences):
{{
  "headline_suggestions": ["headline 1", "headline 2", "headline 3"],
  "about_optimized": "<rewritten or generated about section as a single string — NEVER empty>",
  "about_keywords_added": ["keyword1", "keyword2"],
  "experience_optimized": "<rewritten experience as a SINGLE PLAIN-TEXT STRING using line breaks (\\n) to separate entries. Format each role as: Title | Company\nDates · Location\n  • bullet 1\n  • bullet 2.  Do NOT return a JSON array or list of objects — return ONE string. Return empty string if experience was not provided.>",
  "experience_keywords_added": ["keyword1", "keyword2"],
  "general_tips": ["tip 1", "tip 2", "tip 3"]
}}
"""

    result = await llm_client.generate_json(
        prompt=prompt,
        system_role=(
            "You are a world-class LinkedIn profile optimiser. "
            "Output valid JSON only. Be specific, actionable, and professional."
        ),
        max_tokens=2500,
        temperature=0.5,
    )

    # ── Normalise & sanitise the response ──────────────────────────
    _PLACEHOLDER = "(not provided)"

    headline_suggestions = result.get("headline_suggestions", [])
    if not isinstance(headline_suggestions, list):
        headline_suggestions = []
    headline_suggestions = [
        str(h).strip()[:150] for h in headline_suggestions
        if h and str(h).strip().lower() != _PLACEHOLDER
    ]

    about_optimized = str(result.get("about_optimized", "")).strip()
    if about_optimized.lower() == _PLACEHOLDER:
        about_optimized = ""
    about_keywords = result.get("about_keywords_added", [])
    if not isinstance(about_keywords, list):
        about_keywords = []

    raw_exp = result.get("experience_optimized", "")
    experience_optimized = _format_experience(raw_exp)
    if experience_optimized.lower() == _PLACEHOLDER:
        experience_optimized = ""
    experience_keywords = result.get("experience_keywords_added", [])
    if not isinstance(experience_keywords, list):
        experience_keywords = []
    # If experience was not provided by the user, clear any generated content
    if not request.experience:
        experience_optimized = ""
        experience_keywords = []

    general_tips = result.get("general_tips", [])
    if not isinstance(general_tips, list):
        general_tips = []
    general_tips = [str(t).strip() for t in general_tips if t]

    # ── Persist to history ─────────────────────────────────────────
    try:
        await db["linkedin_optimizations"].insert_one({
            "user_id": current_user["id"],
            "job_id": ObjectId(request.job_id),
            "original": {
                "headline": request.headline,
                "about": request.about,
                "experience": request.experience,
            },
            "optimized": {
                "headline_suggestions": headline_suggestions,
                "about_optimized": about_optimized,
                "about_keywords_added": about_keywords,
                "experience_optimized": experience_optimized,
                "experience_keywords_added": experience_keywords,
                "general_tips": general_tips,
            },
            "created_at": datetime.now(timezone.utc),
        })
    except Exception:
        logger.exception("Failed to save LinkedIn optimization history")

    return {
        "headline_suggestions": headline_suggestions,
        "about_optimized": about_optimized,
        "about_keywords_added": [str(k) for k in about_keywords],
        "experience_optimized": experience_optimized,
        "experience_keywords_added": [str(k) for k in experience_keywords],
        "general_tips": general_tips,
    }
