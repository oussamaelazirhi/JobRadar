from transformers import pipeline

# modèle NLP Hugging Face
classifier = pipeline(
    "zero-shot-classification",
    model="facebook/bart-large-mnli"
)

# compétences possibles
candidate_labels = [
    "Finance",
    "Accounting",
    "Banking",
    "Investment",
    "Risk Management",
    "Software Engineering",
    "Data Science",
    "Marketing",
    "Sales",
    "Human Resources",
    "Healthcare"
]


def extract_skills(text: str):

    result = classifier(
        text[:1000],
        candidate_labels
    )

    detected_skills = []

    for label, score in zip(result["labels"], result["scores"]):

        if score > 0.3:
            detected_skills.append({
                "skill": label,
                "score": round(score, 2)
            })

    return detected_skills