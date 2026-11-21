
import os

from dotenv import load_dotenv
from google import genai
from google.genai import types

load_dotenv()

API_KEY = os.getenv("GEMINI_API_KEY")

if not API_KEY:
    raise RuntimeError(
        "GEMINI_API_KEY is not configured. Add it to ai-service/.env."
    )

client = genai.Client(
    api_key=API_KEY,
    http_options={"timeout": 30000}
)

EMBEDDING_MODEL = "gemini-embedding-001"


def generate_document_embedding(text: str) -> list[float]:
    """
    Generate an embedding for a document chunk.
    """

    if not text or not text.strip():
        raise ValueError("Text cannot be empty.")

    response = client.models.embed_content(
        model=EMBEDDING_MODEL,
        contents=text,
        config=types.EmbedContentConfig(
            task_type="RETRIEVAL_DOCUMENT",
            output_dimensionality=768
        )
    )

    return response.embeddings[0].values


def generate_query_embedding(text: str) -> list[float]:
    """
    Generate an embedding for a student's question.
    """

    if not text or not text.strip():
        raise ValueError("Query cannot be empty.")

    response = client.models.embed_content(
        model=EMBEDDING_MODEL,
        contents=text,
        config=types.EmbedContentConfig(
            task_type="RETRIEVAL_QUERY",
            output_dimensionality=768
        )
    )

    return response.embeddings[0].values
