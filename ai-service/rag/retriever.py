from rag.embeddings import generate_query_embedding
from rag.vector_store import search_documents


def retrieve_relevant_chunks(
    question: str,
    n_results: int = 3
) -> list[dict]:

    if not question or not question.strip():
        raise ValueError("Question cannot be empty.")

    query_embedding = generate_query_embedding(question)

    results = search_documents(
        query_embedding=query_embedding,
        n_results=n_results
    )

    return results