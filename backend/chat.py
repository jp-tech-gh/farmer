import json
import os
import re
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from openai import OpenAI   # make sure this is your correct import path
from datetime import datetime

# ------------------- Config -------------------
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
RESULTS_LOG = os.path.join(BASE_DIR, "results_log.json")


if os.path.exists(RESULTS_LOG):
    with open(RESULTS_LOG, "r") as f:
        results_log = json.load(f)
else:
    results_log = []

# ------------------- OpenAI Client -------------------
client = OpenAI(api_key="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")  # Replace with your actual key

# ------------------- FastAPI App -------------------
app = FastAPI(title="Krishisahayak API", version="1.0")
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],

    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ------------------- Request Schema -------------------
class DiagnosisRequest(BaseModel):
    image_base64: str   # base64 string of the image (without `data:image/...` prefix)

# ------------------- GPT-based Diagnosis -------------------
def openai_identify_crop_and_disease_from_base64(image_b64: str):
    prompt = """
You are an expert in agriculture.

A farmer has sent you a photo of a crop. Identify:
1. The crop type.
2. If the crop is healthy or has any disease.
3. A brief description of the issue (if any).
4. Suggested remedies.
5. Suggest some medical treatments, medicines which can be used with time duration as well.
6. Estimate the time remaining for harvest in weeks or months.

Respond in **strict JSON format** as:

{
  "crop": "name",
  "disease": "name or 'healthy'",
  "description": "short explanation such that normal human being or farmer could understand",
  "remedies": ["remedy 1", "remedy 2"],
  "medicines": ["medicine with time duration 1", "medicine with time duration 2"],
  "harvest_time": "X weeks" or "Y months"
}
"""

    try:
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {
                    "role": "user",
                    "content": [
                        {"type": "text", "text": prompt},
                        {
                            "type": "image_url",
                            "image_url": {
                                "url": f"data:image/jpeg;base64,{image_b64}"
                            },
                        },
                    ],
                }
            ],
            temperature=0,
            max_tokens=500,
        )

        result_text = response.choices[0].message.content

        # Extract JSON object from response
        match = re.search(r"\{.*\}", result_text, re.DOTALL)
        if not match:
            raise ValueError("No valid JSON found in response.")

        result_json = json.loads(match.group(0))

        return {
            "crop": result_json.get("crop", "unknown"),
            "disease": result_json.get("disease", "unknown"),
            "description": result_json.get("description", "N/A"),
            "remedies": result_json.get("remedies", []),
            "medicines": result_json.get("medicines", []),
            "harvest_time": result_json.get("harvest_time", "unknown"),
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error during diagnosis: {str(e)}")

# ------------------- Log Result -------------------
def log_result(crop, disease):
    entry = {
        "timestamp": datetime.now().isoformat(),
        "crop": crop,
        "disease": disease,
    }
    results_log.append(entry)
    with open(RESULTS_LOG, "w") as f:
        json.dump(results_log, f, indent=2)

# ------------------- API Endpoint -------------------
@app.post("/diagnose")
def diagnose_crop(request: DiagnosisRequest):
    result = openai_identify_crop_and_disease_from_base64(request.image_base64)
    log_result(result["crop"], result["disease"])
    return result
