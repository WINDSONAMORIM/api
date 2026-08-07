export const PATTERN_COMPROVANTE = [
    /VALOR\s*COBRADO\s*(\d{1,3}(?:\.\d{3})*,\d{2})/i,
    /VALOR\s*:?\s*(\d{1,3}(?:\.\d{3})*,\d{2})/i
];


 
            // match = re.search(r"VALOR:\s*([\d\.]+,\d{2})", self.firstPage)
            // match = re.search(r"(VALOR TOTAL|VALOR)[^\d]*([\d\.]+,\d{2})", self.firstPage)
            // match = re.search(r"VALOR[:\s]*R?\$?[^\d]*(\d{1,3}(?:\.\d{3})*,\d{2})", self.firstPage)
            // match = re.search(r"(VALOR COBRADO|VALOR)[^\d]*(\d{1,3}(?:\.\d{3})*,\d{2})", self.firstPage)     
            // match = re.search(r"VALOR:\s*R?\$?([0-9\.\,]+)", self.firstPage)
   