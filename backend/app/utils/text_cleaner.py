def clean_text(text, max_length=1500):
    if not text:
        return ""

    # supprime HTML si besoin + coupe texte trop long
    return str(text)[:max_length]