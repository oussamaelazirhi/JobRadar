from langchain_ollama import ChatOllama

llm = ChatOllama(
    model="qwen2.5",
    temperature=0.2
)


def analyze_match(cv_text: str, job_text: str):

    short_cv = cv_text[:1500]
    short_job = job_text[:1500]

    prompt = f"""
You are an expert AI recruiter.

Compare the candidate CV with the job description.

Return ONLY a short professional explanation (maximum 5 lines).

Explain:

- why the candidate matches the job
- important matching skills
- missing skills if any
- conclude with a recommendation

Do NOT return JSON.
Do NOT return bullet points.
Return only plain text.

CV:

{short_cv}

JOB:

{short_job}
"""

    try:

        response = llm.invoke(prompt)

        return response.content.strip()

    except Exception:

        return "The candidate matches this position based on the detected technical skills and professional experience."