import camelot
import cv2
import pytesseract
import re
from pytesseract import Output

def clean_numeric(value):
    """Extracts the first float or int from a mixed string like '98.3% n=2' or '1199 sec, n=1'."""
    if not isinstance(value, str):
        return value
    match = re.search(r'\d+(\.\d+)?', value.replace(",", ""))
    return float(match.group(0)) if match else value

def extract_tables_from_pdf(filepath):
    try:
        tables = camelot.read_pdf(filepath, pages='all')
        result = []

        for table in tables:
            df = table.df

            # Clean column headers
            df.columns = [col.strip() for col in df.iloc[0]]
            df = df.iloc[1:]

            cleaned_rows = []
            for _, row in df.iterrows():
                row_dict = {}
                for col, val in row.items():
                    val = val.strip()
                    cleaned = clean_numeric(val)
                    row_dict[col] = cleaned
                cleaned_rows.append(row_dict)

            result.append(cleaned_rows)

        return result

    except Exception as e:
        return [{"error": f"PDF extraction failed: {str(e)}"}]

def extract_tables_from_image(filepath):
    try:
        image = cv2.imread(filepath)
        gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)

        # Optional: improve OCR accuracy with threshold
        _, thresh = cv2.threshold(gray, 150, 255, cv2.THRESH_BINARY)

        # Get OCR data
        data = pytesseract.image_to_data(thresh, output_type=Output.DICT)

        rows = []
        current_row = []
        last_y = None
        tolerance = 15

        for i in range(len(data['text'])):
            text = data['text'][i].strip()
            if not text:
                continue
            y = data['top'][i]
            if last_y is None or abs(y - last_y) < tolerance:
                current_row.append(text)
            else:
                rows.append(current_row)
                current_row = [text]
            last_y = y

        if current_row:
            rows.append(current_row)

        # Convert to dicts
        max_len = max(len(row) for row in rows)
        result = []
        for row in rows:
            entry = {}
            for i in range(max_len):
                key = f"col_{i+1}"
                val = row[i] if i < len(row) else ""
                entry[key] = clean_numeric(val)
            result.append(entry)

        return [result]

    except Exception as e:
        return [{"error": f"OCR failed: {str(e)}"}]