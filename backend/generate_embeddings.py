import os
os.chdir(os.path.dirname(os.path.abspath(__file__)))

import pandas as pd
import numpy as np
from sentence_transformers import SentenceTransformer

# Load cleaned data
df = pd.read_csv("movies_clean.csv")

# Load embedding model
model = SentenceTransformer("all-MiniLM-L6-v2")

# Generate embeddings from "combined" text
print("Generating embeddings... please wait (2–5 minutes)")
embeddings = model.encode(df["combined"].tolist(), show_progress_bar=True)

# Save embeddings
np.save("embeddings.npy", embeddings)

print("Embeddings generated and saved as embeddings.npy")
