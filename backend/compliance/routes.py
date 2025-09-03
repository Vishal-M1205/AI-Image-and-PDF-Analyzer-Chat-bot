import os, csv
from flask import Blueprint, request, jsonify
from .extractor import extract_text_from_pdf, extract_text_from_image
from .analyzer import analyze_text_from_text_and_db
from model import db, ComplianceRule
from flask_cors import CORS
compliance_bp = Blueprint("compliance", __name__)
CORS(compliance_bp)
@compliance_bp.route("/analyze", methods=["POST"])
def analyze():
    file = request.files["file"]
    path = os.path.join("temp", file.filename)
    file.save(path)

    # Detect file type
    if file.filename.lower().endswith(".pdf"):
        text = extract_text_from_pdf(path)
    elif file.filename.lower().endswith((".jpg", ".jpeg", ".png")):
        text = extract_text_from_image(path)
    else:
        return jsonify({"error": "Unsupported file format"}), 400

    findings = analyze_text_from_text_and_db(text)
    os.remove(path)

    return jsonify({
        "results": findings,
        "text": text
    })

@compliance_bp.route("/rules", methods=["GET"])
def get_all_rules():
    rules = ComplianceRule.query.all()
    return jsonify([
        {
            "id": r.id,
            "standard": r.standard,
            "article": r.article,
            "requirement": r.requirement,
            "keywords": r.keywords,
            "recommendation": r.recommendation
        } for r in rules
    ])

@compliance_bp.route("/rules/<int:rule_id>", methods=["DELETE"])
def delete_rule(rule_id):
    rule = ComplianceRule.query.get(rule_id)
    if rule:
        db.session.delete(rule)
        db.session.commit()
        return jsonify({"message": "Rule deleted"}), 200
    else:
        return jsonify({"error": "Rule not found"}), 404


@compliance_bp.route("/upload-rules", methods=["POST"])
def upload_rules():
    try:
        if 'file' not in request.files:
            return jsonify({"error": "No file uploaded"}), 400

        file = request.files['file']
        if not file.filename.endswith(".csv"):
            return jsonify({"error": "Please upload a CSV file."}), 400

        path = os.path.join("temp", file.filename)
        file.save(path)

        with open(path, newline='', encoding='utf-8') as csvfile:
            reader = csv.DictReader(csvfile)
            for row in reader:
                rule = ComplianceRule(
                    standard=row['standard'],
                    article=row['article'],
                    requirement=row['requirement'],
                    keywords=row['keywords'],
                    recommendation=row['recommendation']
                )
                db.session.add(rule)
            db.session.commit()

        os.remove(path)
        return jsonify({"message": "Rules uploaded successfully!"}), 201

    except Exception as e:
        print(f"Error: {e}")  # ✅ Log full error in terminal
        return jsonify({"error": str(e)}), 500
