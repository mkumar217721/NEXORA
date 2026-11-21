
from rag.retriever import retrieve_relevant_chunks


def search_knowledge(query: str) -> str:
    """
    Search uploaded educational PDFs for relevant information.

    Args:
        query: Question or topic to search in uploaded documents.
    """

    if not query or not query.strip():
        return "Please provide a valid search query."

    results = retrieve_relevant_chunks(
        question=query,
        n_results=3
    )

    if not results:
        return "No relevant information found in uploaded documents."

    formatted_results = []

    for index, item in enumerate(results, start=1):
        source = item["metadata"].get("source", "Unknown")

        formatted_results.append(
            f"Result {index}\n"
            f"Source: {source}\n"
            f"Content: {item['text']}"
        )

    return "\n\n".join(formatted_results)
