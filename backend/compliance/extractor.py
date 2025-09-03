# extractor.py
import fitz  # PyMuPDF
from pdf2image import convert_from_path
import pytesseract
from PIL import Image
import os

def extract_text_from_pdf(file_path):
    text = ""

    try:
        # 🧾 Try to extract from text-based PDF
        doc = fitz.open(file_path)
        for page in doc:
            page_text = page.get_text()
            text += page_text + "\n"
        doc.close()

        # 🕵️‍♂️ If no text found, treat it as image-based PDF
        if not text.strip():
            print("Fallback to OCR: Scanned PDF detected")
            images = convert_from_path(file_path)
            for img in images:
                text += pytesseract.image_to_string(img) + "\n"

    except Exception as e:
        print(f"PDF extraction failed: {e}")
        return ""

    return text.strip()

def extract_text_from_image(file_path):
    try:
        image = Image.open(file_path)
        text = pytesseract.image_to_string(image)
        return text.strip()
    except Exception as e:
        print(f"Image extraction failed: {e}")
        return ""
