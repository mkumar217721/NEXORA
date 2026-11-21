

from pathlib import Path
from uuid import uuid4

import chromadb


# Persistent ChromaDB location
CHROMA_DB_PATH = Path("C:/nexora_test/chroma_db")
CHROMA_DB_PATH.mkdir(parents=True, exist_ok=True)


# Create a persistent ChromaDB client
client = chromadb.PersistentClient(
    path=str(CHROMA_DB_PATH)
)


# Create or connect to the NEXORA collection
collection = client.get_or_create_collection(
    name="nexora_knowledge",
    metadata={
        "description": "NEXORA educational documents"
    }
)


def add_documents(
    chunks: list[str],
    embeddings: list[list[float]],
    source: str = "unknown"
) -> int:
    """
    Store text chunks and their embeddings in ChromaDB.
    Replace previously stored chunks from the same source.
    """

    if len(chunks) != len(embeddings):
        raise ValueError(
            "Number of chunks and embeddings must match."
        )

    if not chunks:
        raise ValueError("No text chunks provided.")

    # Remove older chunks from the same source
    collection.delete(
        where={"source": source}
    )

    ids = [str(uuid4()) for _ in chunks]

    metadata = [
        {
            "source": source,
            "chunk_index": index
        }
        for index in range(len(chunks))
    ]

    collection.add(
        ids=ids,
        documents=chunks,
        embeddings=embeddings,
        metadatas=metadata
    )

    return len(chunks)


def search_documents(
    query_embedding: list[float],
    n_results: int = 3
) -> list[dict]:
    """
    Find the most relevant document chunks.
    """

    if not query_embedding:
        raise ValueError(
            "Query embedding cannot be empty."
        )

    if n_results <= 0:
        raise ValueError(
            "n_results must be greater than zero."
        )

    total_documents = collection.count()

    if total_documents == 0:
        return []

    results = collection.query(
        query_embeddings=[query_embedding],
        n_results=min(n_results, total_documents),
        include=[
            "documents",
            "metadatas",
            "distances"
        ]
    )

    documents = results.get("documents", [[]])[0]
    metadatas = results.get("metadatas", [[]])[0]
    distances = results.get("distances", [[]])[0]

    matches = []

    for document, metadata, distance in zip(
        documents,
        metadatas,
        distances
    ):
        matches.append({
            "text": document,
            "metadata": metadata,
            "distance": distance
        })

    return matches


def get_document_count() -> int:
    """
    Return the total number of stored chunks.
    """

    return collection.count()
