export interface NFeProc {
    nfeProc: {
        NFe: {
            infNFe: InfNFe;
        };
    };
}

interface InfNFe {
  total: {
    ICMSTot: {
      vNF: string;
    };
    vNFTot: string;
  };
}

interface Cobr {
  fat?: {
    nFat?: string;
    vOrig?: string;
    vDesc?: string;
    vLiq?: string;
  };
}

interface DetPag {
  indPag: string;
  tPag: string;
  vPag: string;
}

interface Pag {
  detPag: DetPag | DetPag[];
}

