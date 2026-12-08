from langchain_ollama import ChatOllama

llm = ChatOllama(
    model="qwen2.5",
    temperature=0.2
)


def extract_skills(text: str):

    short_text = text[:3000]

    prompt = f"""
You are an AI recruitment assistant.

Analyze the following text.

The text can be:
- a CV
- a job offer

Extract ONLY the technical and professional skills.

Rules:
- Return ONLY skills.
- Separate skills with commas.
- No explanations.
- No numbering.
- Remove duplicates.
- Include skills mentioned inside work experience or project descriptions.

TEXT:

{short_text}
"""

    try:

        response = llm.invoke(prompt)

        return response.content.strip()

    except Exception:

        return ""