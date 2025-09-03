from model import ComplianceRule

def analyze_text_from_text_and_db(text):
    rules = ComplianceRule.query.all()
    findings = []
    for r in rules:
        keywords = [k.strip().lower() for k in r.keywords.split(",")]
        if not any(k in text.lower() for k in keywords):
            findings.append({
                "standard": r.standard,
                "article": r.article,
                "requirement": r.requirement,
                "recommendation": r.recommendation
            })
    return findings
