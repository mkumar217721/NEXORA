
from pathlib import Path

from rag.pdf_loader import extract_text_from_pdf
from rag.text_splitter import split_text
from rag.embeddings import generate_document_embedding
from rag.vector_store import add_documents


def process_pdf(file_path: str, source_name: str) -> dict:
    """
    Extract PDF text, split it into chunks,
    generate embeddings, and save them in ChromaDB.
    """

    # Step 1: Extract text from PDF
    extracted_text = extract_text_from_pdf(file_path)

    # Step 2: Split text into chunks
    chunks = split_text(
        extracted_text,
        chunk_size=1000,
        chunk_overlap=200
    )

    if not chunks:
        raise ValueError("No readable text chunks found in PDF.")

    # Step 3: Generate embeddings
    embeddings = [
        generate_document_embedding(chunk)
        for chunk in chunks
    ]

    # Step 4: Store chunks and embeddings
    stored_count = add_documents(
        chunks=chunks,
        embeddings=embeddings,
        source=source_name
    )

    return {
        "success": True,
        "filename": source_name,
        "total_chunks": len(chunks),
        "stored_chunks": stored_count,
        "message": "PDF processed and stored successfully."
    }

