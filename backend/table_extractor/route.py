from flask import Blueprint, request, jsonify
import os
from table_extractor.extractor import extract_tables_from_pdf, extract_tables_from_image

table_extractor_bp = Blueprint('table_extractor', __name__)
UPLOAD_FOLDER = 'uploads'
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

@table_extractor_bp.route('/extract-table', methods=['POST'])
def extract_table():
    if 'file' not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    file = request.files['file']
    ext = file.filename.rsplit('.', 1)[-1].lower()
    filepath = os.path.join(UPLOAD_FOLDER, file.filename)
    file.save(filepath)

    if ext == 'pdf':
        result = extract_tables_from_pdf(filepath)
    elif ext in ['png', 'jpg', 'jpeg']:
        result = extract_tables_from_image(filepath)
    else:
        return jsonify({"error": "Unsupported file type"}), 400

    return jsonify({"tables": result})
