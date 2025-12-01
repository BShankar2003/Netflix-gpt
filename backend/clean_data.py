import pandas as pd
import ast

# Load the dataset
df = pd.read_csv("backend/tmdb_5000_movies.csv")

# Convert JSON-like strings into Python lists
def extract_names(text):
    try:
        items = ast.literal_eval(text)
        return ", ".join([item['name'] for item in items])
    except:
        return ""

df['genres'] = df['genres'].apply(extract_names)
df['keywords'] = df['keywords'].apply(extract_names)

# Replace missing overviews with title
df['overview'] = df['overview'].fillna(df['title'])

# Create combined text field
df['combined'] = (
    df['title'].astype(str) + " "
    + df['overview'].astype(str) + " "
    + df['genres'].astype(str) + " "
    + df['keywords'].astype(str)
)

# Keep only the required columns
clean_df = df[['title', 'overview', 'genres', 'keywords', 'combined']]

# Save cleaned file
clean_df.to_csv("movies_clean.csv", index=False)

print("Cleaning complete! File saved as movies_clean.csv")
