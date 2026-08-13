export const PATTERN_PEDIDO = [
  /PEDIDOS?:?\s*\[(2\d{5})\]/i,
  /HMB\s*\|?\s*PEDIDOS?:?\s*\[?(2\d{5})\]?/i,
  /OC\s*((2\d{5})(?:\s*2\d{5})*)/i,
  /NP\-?\s*((2\d{5})(?:\s*2\d{5})*)/i,
];