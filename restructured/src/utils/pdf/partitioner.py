import fitz

class PDFElementMetadata:
    def __init__(self, coordinates, page_number):
        self.page_number = page_number
        self.coordinates = coordinates
        self.emphasized_text_contents = None

    def __str__(self):
        return f"Coordinates: {self.coordinates}, Page Number: {self.page_number}, Emphasized Text: {self.emphasized_text_contents}"

class PDFElement:
    def __init__(self, element_id, text, element_type, coordinates, page_number):
        self.id = element_id
        self.text = text
        self.type = element_type
        self.metadata = PDFElementMetadata(coordinates, page_number)
    
    def __str__(self):
        return f"ID: {self.id}, Text: {self.text}, Type: {self.type}, Metadata: {self.metadata}"

class PDFECoordinates: 
    def __init__(self, points):
        self.points = points

    def to_dict(self):
        return {'points': self.points}

def partition_pdf(content):
    """
    Finding paragraphs in the PDF file and assigning an ID to each paragraph.

    Parameters
    ----------
    content : bytes
        The PDF file to partition
    
    Returns
    -------
    PDFElement (element_id, text, "Paragraph", coordinates, page_num) : list[PDFElement]
    """
    elements = []
    element_id = 1
    with fitz.open(stream=content) as pdf_doc:
        for page_num in range(pdf_doc.page_count):
            page = pdf_doc.load_page(page_num)
            blocks = page.get_text("blocks")
            blocks.sort(key=lambda b: (b[1], b[0]))

            # a simple paragraph tokenizer 
            for block in blocks:
                text = block[4]
                coordinates = PDFECoordinates(fitz.Rect(block[:4]))
                element = PDFElement(element_id, text, "Paragraph", coordinates, page_num + 1)
                if len(text) > 3:
                    elements.append(element)
                    element_id += 1
            # You can add similar logic for images and tables if needed
    return elements

