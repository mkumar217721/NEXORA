
import pymupdf


def extract_text_from_pdf(file_path: str) -> str:
    """
    Extract text from all pages of a PDF file.
    """

    try:
        document = pymupdf.open(file_path)

        extracted_text = []

        for page_number, page in enumerate(document, start=1):
            page_text = page.get_text("text")

            if page_text.strip():
                extracted_text.append(
                    f"\n--- Page {page_number} ---\n{page_text}"
                )

        document.close()

        full_text = "\n".join(extracted_text)

        if not full_text.strip():
            raise ValueError(
                "No readable text found in the PDF."
            )

        return full_text

    except Exception as error:
        raise ValueError(
            f"PDF extraction failed: {str(error)}"
        ) from error
