import requests
from fastapi import APIRouter
from sentence_transformers import SentenceTransformer
import faiss
import pandas as pd
import time
from langdetect import detect

router = APIRouter()
model = SentenceTransformer(
    "sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2"
)
# index = faiss.read_index("qa_index.faiss")
# df = pd.read_pickle("qa_metadata.pkl")
faculties = [
    "Eğitim Fakültesi",
    "İnsan ve Toplum Bilimleri Fakültesi",
    "Hukuk Fakültesi",
    "Sağlık Bilimleri Fakültesi",
    "Mühendislik ve Doğa Bilimleri Fakültesi",
    "Spor Bilimleri Fakültesi",
    "İşletme ve Yönetim Bilimleri Fakültesi",
    "İslami İlimler Fakltesi",
    "Üniversite Geneli",
]


def load_faculty_index(faculty):
    safe = (
        faculty.replace(" ", "_")
        .replace("ğ", "g")
        .replace("İ", "I")
        .replace("ü", "u")
        .replace("ş", "s")
        .replace("ç", "c")
    )
    index = faiss.read_index(f"indices/{safe}.faiss")
    df = pd.read_pickle(f"indices/{safe}.pkl")
    return index, df


indexes = {}
for i in faculties:
    indexes[i] = load_faculty_index(i)


def generate_with_ollama(prompt):
    response = requests.post(
        "http://localhost:11434/api/generate",
        json={"model": "mistral", "prompt": prompt, "stream": False},
    )
    return response.json()["response"]


def build_prompt(query, index, df, top_k=3):
    query_lang = detect(query)
    lang_instruction = {
        "en": "Please answer in English.",
        "tr": "Lütfen Türkçe yanıt ver.",
        "ar": "يرجى الرد باللغة العربية.",
    }.get(query_lang, "Please answer in the language of the question.")
    query_vec = model.encode([query], convert_to_numpy=True)
    _, indices = index.search(query_vec, top_k)

    context = ""
    for idx in indices[0]:
        row = df.iloc[idx]
        context += f"Q: {row['Soru']}\nA: {row['Cevap']}\n\n"

    prompt = f"""
Aşağıda üniversitenin bilgi veritabanından bazı soru-cevap örnekleri verilmiştir.

Kullanıcının ifadesini, sadece bu bilgilere dayanarak yanıtla.

Cevap:
- Ne çok kısa, ne çok uzun olsun.
- Açık, net, anlaşılır ve konuya odaklı olsun.
- Uydurma bilgi verme.
- {lang_instruction}

---

Veritabanı:

{context}

Soru:
{query}

Yanıtın:
"""
    return prompt


@router.post("/")
async def ask_question(payload: dict):
    question = payload.get("question")
    faculty = payload.get("faculty")

    if not question or not faculty:
        return {"error": "Both 'question' and 'faculty' fields are required."}

    start_time = time.time()
    index, df = indexes[faculty]
    index_time = time.time() - start_time

    start_time = time.time()
    prompt = build_prompt(question, index, df)
    prompt_time = time.time() - start_time

    start_time = time.time()
    answer = generate_with_ollama(prompt)
    answer_time = time.time() - start_time
    print(prompt)
    return {
        "answer": f"{answer}",
        "timing": {
            "index_loading": index_time,
            "prompt_building": prompt_time,
            "answer_generation": answer_time,
        },
        "prompt": prompt,
    }
