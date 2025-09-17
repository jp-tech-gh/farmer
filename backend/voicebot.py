from fastapi import FastAPI, UploadFile, Form
from fastapi.middleware.cors import CORSMiddleware
import openai
import speech_recognition as sr
from gtts import gTTS
import uuid
import os

# 🔑 Add your OpenAI API Key
openai.api_key = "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"


app = FastAPI()

# Enable CORS so your frontend (JSX) can access it
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # or your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 🟢 Speak text endpoint (optional, if frontend wants TTS URL)
@app.post("/speak/")
async def speak_text_endpoint(text: str = Form(...), lang: str = Form('en')):
    filename = f"answer_{uuid.uuid4().hex}.mp3"
    tts = gTTS(text=text, lang=lang)
    tts.save(filename)
    # Return filename (frontend can fetch it)
    return {"audio_file": filename}

# 🟢 Transcribe uploaded audio
@app.post("/transcribe/")
async def transcribe_audio(file: UploadFile, lang: str = Form('en')):
    temp_filename = f"temp_{uuid.uuid4().hex}.wav"
    with open(temp_filename, "wb") as f:
        f.write(await file.read())

    r = sr.Recognizer()
    with sr.AudioFile(temp_filename) as source:
        audio_data = r.record(source)
        try:
            transcript = openai.audio.transcriptions.create(
                model="whisper-1",
                file=open(temp_filename, "rb"),
                language=lang
            )
            os.remove(temp_filename)
            return {"transcript": transcript.text}
        except Exception as e:
            os.remove(temp_filename)
            return {"error": str(e)}

# 🟢 Ask GPT farming bot
@app.post("/ask/")
async def ask_bot(question: str = Form(...), lang_name: str = Form('English')):
    system_prompt = f"You are a farming assistant. Respond ONLY in {lang_name}. Keep replies simple for farmers."
    response = openai.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": question}
        ]
    )
    answer = response.choices[0].message.content
    return {"reply": answer}
