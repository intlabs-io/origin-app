import logging

import fitz  # PyMuPDF

logger = logging.getLogger(__name__)

def extract_text(pdf_bytes: bytes) -> str:
    """Extract text from *pdf_bytes* using PyMuPDF (fitz)."""

    with fitz.open(stream=pdf_bytes, filetype="pdf") as doc:
        result = "\n".join(page.get_text() for page in doc)

        # Post-process: remove known garbage text created by overlay artefacts
        # in certain PDF generators (e.g., black-box redactions).
        garbage = (
            "rVkp.nVo{eam{=OIdVK,:})nqBk0X]4ju;t2Jw7%CxB)+^7v[7RG48eTlYED@pX%sl;C5u[H&HH6##))S2w~L|E>CYjf;P.MS(<]42V3>tDAnoXI?e;M7~X-(-I_VN+sGj]2"
        )

        return result.replace(garbage, "")
    
def toc_text(pdf_bytes: bytes) -> str:
    """Extract table of contents text from *pdf_bytes* using PyMuPDF (fitz)."""
    
    with fitz.open(stream=pdf_bytes, filetype="pdf") as doc:
        toc = doc.get_toc()
        result = []
        
        for entry in toc:
            level, title, page = entry
            indent = "  " * (level - 1)  # Indent based on TOC level
            result.append(f"{indent}{title} (page {page})")
        
        return "\n".join(result)

def extract_comments(pdf_bytes: bytes) -> str:
    """Return newline-separated string of all PDF annotation / comment contents.

    This leverages PyMuPDF (``fitz``) to iterate over every page and collect
    the *content* (a.k.a. *contents*) field of each annotation. The helper is
    intentionally liberal in what it accepts as a comment – if a particular
    annotation lacks a *content* entry, it will be skipped.
    """

    comments: list[str] = []
    with fitz.open(stream=pdf_bytes, filetype="pdf") as doc:
        for page in doc:
            # ``page.annots()`` iterates over all annotations on the page.
            for annot in page.annots() or []:  # ``or []`` handles "None" cases.
                try:
                    info = annot.info or {}
                except AttributeError:
                    # Safety for unexpected annotation interfaces.
                    info = {}

                # PyMuPDF stores the free-text content in either "content" or
                # "contents" depending on the annotation type.
                content = info.get("content") or info.get("contents")
                if content:
                    comments.append(content)

    return "\n".join(comments)

def page_count(pdf_bytes: bytes) -> int:
    """Return the number of pages in *pdf_bytes* using PyMuPDF (fitz)."""
    with fitz.open(stream=pdf_bytes, filetype="pdf") as doc:
        return doc.page_count
