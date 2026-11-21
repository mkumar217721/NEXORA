import os

from dotenv import load_dotenv
from google import genai

from rag.retriever import retrieve_relevant_chunks

load_dotenv()

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)

MODEL = os.getenv(
    "GEMINI_MODEL",
    "gemini-3.8-flash"
)


def answer_from_documents(question: str) -> dict:

    if not question or not question.strip():
        raise ValueError("Question cannot be empty.")

    retrieved_chunks = retrieve_relevant_chunks(
        question=question,
        n_results=4
    )

    if not retrieved_chunks:
        return {
            "answer": "No relevant information found in uploaded documents.",
            "sources": []
        }

    context = "\n\n".join(
        [
            f"Source: {item['metadata'].get('source', 'Unknown')}\n"
            f"{item['text']}"
            for item in retrieved_chunks
        ]
    )

    prompt = f"""
You are NEXORA AI, an educational assistant.

Answer the question using the provided document context.

Rules:
1. Use the document context as the primary source.
2. Do not invent facts.
3. If the answer is not present, say so clearly.
4. Explain in simple language.

DOCUMENT CONTEXT:
{context}

QUESTION:
{question}
"""

    try:
        response = client.models.generate_content(
            model=MODEL,
            contents=prompt
        )

        sources = list({
            item["metadata"].get("source", "Unknown")
            for item in retrieved_chunks
        })

        return {
            "answer": response.text or "No answer generated.",
            "sources": sources
        }

    except Exception as error:
        print("RAG Answer Error:", str(error))
        raise RuntimeError(
            "Could not generate an answer from documents."
        ) from error