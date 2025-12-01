import os
os.chdir(os.path.dirname(os.path.abspath(__file__)))

import pandas as pd
import numpy as np
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity

# Initialize FastAPI app
app = FastAPI()

# Allow frontend (React) to access API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load data and model
df = pd.read_csv("movies_clean.csv")
embeddings = np.load("embeddings.npy")

model = SentenceTransformer("all-MiniLM-L6-v2")

@app.get("/")
def home():
    return {"message": "Netflix-GPT backend is running!"}

@app.get("/recommend")
def recommend(q: str):
    query_vec = model.encode([q])
    scores = cosine_similarity(query_vec, embeddings)[0]

    # Top 10 best matches
    top_idx = np.argsort(scores)[::-1][:10]

    results = df.iloc[top_idx][["title", "overview", "genres"]].to_dict(orient="records")

    return {"query": q, "results": results}
