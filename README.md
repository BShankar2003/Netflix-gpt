

🎬 Netflix-GPT — AI Semantic Movie Recommendation Engine

Netflix-GPT is an AI-powered semantic movie recommendation system that understands natural-language queries like:

 *“movies like Inception”*
 *“romantic comedy movies”*
 *“time travel sci-fi films”*

Unlike traditional keyword search, Netflix-GPT uses **sentence-transformer embeddings** to find movies based on meaning and context.
It features a **Netflix-style UI**, a **FastAPI backend**, and **semantic similarity search** powered by machine learning.

---

🚀 Features

* 🔍 **Semantic Search** — understands natural language queries
* ⚡ **FastAPI Backend** — fast retrieval & vector similarity
* 🎨 **Netflix-Style React UI** — modern, clean, responsive
* 🧠 **Sentence Transformer Embeddings** — meaningful ranking
* 📄 Uses TMDB 5000 Movie Dataset
* ⚙️ Pre-computed embeddings for instant results
* 🔥 End-to-end full-stack project (Backend + Frontend)

---

🏗️ Tech Stack

**Frontend**

* React.js
* CSS (Netflix-style custom design)

**Backend**

* FastAPI
* Python
* Numpy / Pandas
* Sentence Transformers
* Cosine Similarity

---

📂 Project Structure

```
Netflix-gpt/
│── backend/
│   ├── clean_data.py
│   ├── generate_embeddings.py
│   ├── embeddings.npy
│   ├── movies_clean.csv
│   ├── main.py            # FastAPI backend
│   ├── requirements.txt
│
│── frontend/
│   ├── src/
│   │   ├── App.js
│   │   └── App.css
│   ├── public/
│   │   └── netflix-bg.png
│   └── package.json
│
└── README.md
```

---
⚙️ Installation & Setup

🔹 1️⃣ Backend Setup

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

Backend runs at:
👉 [http://127.0.0.1:8000](http://127.0.0.1:8000)

---
🔹 2️⃣ Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs at:
👉 [http://localhost:3000](http://localhost:3000)

---

🧠 How It Works

1. Cleans movie dataset & creates `"combined"` text field
2. Generates embeddings using sentence-transformers
3. Saves vectors to `embeddings.npy`
4. Backend loads vectors & computes cosine similarity
5. User query → vector → similar movies
6. Frontend displays results in Netflix-style cards

---

📊 Dataset

Uses **TMDB 5000 Movie Dataset**
Source: [https://www.kaggle.com/datasets/tmdb/tmdb-movie-metadata](https://www.kaggle.com/datasets/tmdb/tmdb-movie-metadata)

Includes:

* `tmdb_5000_movies.csv`
* `tmdb_5000_credits.csv`

Processed into:

* `movies_clean.csv` (cleaned metadata)
* `embeddings.npy` (movie embeddings)

---

 🖼️ Screenshots

> Add these after pushing your screenshots:

```
frontend/public/screenshot1.png
frontend/public/screenshot2.png
```

Then reference them like:

```md
![Homepage](./frontend/public/screenshot1.png)
![Search Results](./frontend/public/screenshot2.png)
```

---

🚀 Future Improvements

* 🎬 Fetch real movie posters via TMDB API
* 🧠 Add personalized recommendations
* 🔎 Search by actors, directors, genres
* 🎛 Sort by rating, popularity, year
* 🎨 Add Netflix-style horizontal carousels
* 📱 Improve mobile responsiveness

---

 👨‍💻 Author

**B Shankar Singh**
GitHub: [https://github.com/BShankar2003](https://github.com/BShankar2003)

---

