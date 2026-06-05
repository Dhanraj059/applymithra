import Groq from "groq-sdk";
import { NextResponse } from "next/server";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { resumeFileName, resumeText, jdText } = body;

    if (!resumeFileName || !resumeText || !jdText) {
      return NextResponse.json(
        {
          error:
            "Resume file name, resume text, and job description are required.",
        },
        { status: 400 }
      );
    }

    const prompt = `
You are ApplyMithra, an AI Resume Alignment Engine.

CORE ENGINE LOGIC — LOCKED:
1. Read the Resume Skills section and Experience section.
2. Read the job description.
3. Find JD skills that are missing from the resume Skills section.
4. Add missing JD skills to safelyAddedSkills ONLY when resume experience shows related exposure.
5. Put safelyAddedSkills into updatedResumePreview.skillsAdditions.
6. For every safelyAddedSkill, create matching responsibility bullets for the existing/recent Experience section.
7. Put those bullets into alignedResponsibilities and updatedResumePreview.experienceAdditions.
8. The responsibility bullet must explain how the skill was used in work.
9. If a JD skill is not supported by resume experience, place it in missingSkills.
10. Do not fabricate company names, client names, fake metrics, fake project names, or fake certifications.
11. Do not generate vague bullets like:
   - "Developing applications"
   - "Writing scalable code"
   - "Creating automated tests"
12. Generate professional, ATS-friendly, resume-ready responsibility bullets.
13. Prefer improving recent experience unless another existing experience section is more relevant.

Classification:
- matchingSkills: JD skills already present or clearly supported in resume.
- safelyAddedSkills: JD skills missing from Skills section but supported by resume experience and safe to add.
- missingSkills: JD skills not supported by resume experience and should not be added without user confirmation.
- alignedResponsibilities: Experience bullets generated from safelyAddedSkills and JD role responsibilities.
- recruiterRiskSummary: Explain what may cause recruiter concern.

Resume File Name:
${resumeFileName}

Resume Text:
${resumeText}

Job Description:
${jdText}

Return valid JSON only in this exact structure:

{
  "matchScore": 0,
  "atsScore": 0,
  "recommendation": "Apply",
  "matchingSkills": [],
  "safelyAddedSkills": [],
  "missingSkills": [],
  "alignedResponsibilities": [],
  "recruiterRiskLevel": "Low",
  "recruiterRiskSummary": "",
  "updatedResumePreview": {
    "skillsAdditions": [],
    "experienceAdditions": []
  }
}
`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      temperature: 0.2,
      response_format: {
        type: "json_object",
      },
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const content = completion.choices?.[0]?.message?.content || "{}";
    const result = JSON.parse(content);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Analyze API Error:", error);

    return NextResponse.json({ error: "Analysis failed." }, { status: 500 });
  }
}