import { ZipService } from "../../shared/zip/zip.service.js";
import { XmlService } from "../../shared/xml/xml.service.js";
import { PATTERN_PEDIDO } from "../../shared/xml/patterns/pedido.patterns.js";
import { PATTERN_CONTRATO } from "../../shared/xml/patterns/contrato.patterns.js";
import { PdfService } from "../../shared/pdf/pdf.service.js";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";
import { PATTERN_COMPROVANTE } from "../../shared/pdf/patterns/comprovante.patterns.js";
import { PATTERN_SOLICITACAO } from "../../shared/pdf/patterns/solicitacao.patterns.js";
import { PATTERN_PEDIDO_SMARKETS } from "../../shared/pdf/patterns/pedido.patterns.js";
import fs from "fs/promises";

export interface ValidaProcessoSchema {
  pedidosSolicitacao?: string[],
  pedidosSmarkets?: string[],
  valorComp?: string[],
  pedidosXML?: string[],
  contratoXML?: string,
  valorXML?: number,
  validaPedido?: boolean,

}

export class ValidaProcessoService {
  async validaProcesso(processoZipPdf: string): Promise<ValidaProcessoSchema> {
    console.log("ValidaProcessoService");
    console.log("---------------------------------------");
    const zipService = new ZipService();
    const outputDir = await zipService.extractZip({ processoZipPdf });
    console.log("Diretório:", outputDir);

    const arquivos = await fs.readdir(outputDir);
    console.log("Arquivos:", arquivos);

    const temXml = arquivos.some((arquivo) => arquivo.toLowerCase().endsWith(".xml"));
    console.log("Tem XML?", temXml);
    if (temXml) {
      const pdfService = new PdfService();
      const pdfBytes = await pdfService.OCRPdf(outputDir);
      const pdfObj = await pdfjsLib.getDocument({
        data: new Uint8Array(pdfBytes),
        verbosity: 0,
      }).promise;

      console.log("Verificação em PDF");
      console.log("---------------------------------------");
      console.log("Verificando padrão Pedido Solicitação");
      const pedidosSolicitacao: string[] = [];
      for (let pageNum = 1; pageNum <= pdfObj.numPages; pageNum++) {
        const page = await pdfObj.getPage(pageNum);
        const contentPages = await page.getTextContent();
        const texto = contentPages.items
          .map((item: any) => item.str)
          .join(" ")
          .replace(/\s+/g, " ");

        for (const pattern of PATTERN_SOLICITACAO) {
          const pedidoSolicitacaoMatch = texto.match(pattern);
          if (pedidoSolicitacaoMatch) {
            const pedidos = pedidoSolicitacaoMatch?.[1]
              ?.split("/")
              .map((p) => p.trim());
            pedidos.map((p) => pedidosSolicitacao.push(p));
            console.log("Valor pedido solicitacao match", pedidosSolicitacao);
            break;
          }
        }
      }
      console.log("---------------------------------------");
      console.log("Verificando padrão Pedido Smarkets");
      const pedidosSmarkets = [];

      for (let pageNum = 1; pageNum <= pdfObj.numPages; pageNum++) {
        const page = await pdfObj.getPage(pageNum);
        const contentPages = await page.getTextContent();
        const texto = contentPages.items
          .map((item: any) => item.str)
          .join(" ")
          .replace(/\s+/g, " ");

        for (const pattern of PATTERN_PEDIDO_SMARKETS) {
          const matches = texto.matchAll(pattern);
          for (const match of matches) {
            pedidosSmarkets.push(match[1]);
          }
        }
      }

      const pedidosUnicos = [...new Set(pedidosSmarkets)];
      console.log(
        "pedidosSmarkets Unificados",
        pedidosUnicos.map((p) => p),
      );
      console.log("---------------------------------------");
      const pageComp = await pdfObj.getPage(1);
      console.log("Verificando Valor Comprovante");
      const content = await pageComp.getTextContent();
      const textoComp = content.items
        .map((item: any) => item.str)
        .join(" ")
        .replace(/\s+/g, " ");

      console.log("Comp", textoComp)

      for (const pattern of PATTERN_COMPROVANTE) {
        const valorPagoMatch = textoComp.match(pattern);
        console.log("Match: ", valorPagoMatch)
        if (valorPagoMatch) {
          console.log("Valor pago match", valorPagoMatch[1]);
        }
      }
      console.log("---------------------------------------");
      console.log("Verificação em XML");
      console.log("---------------------------------------");
      try {
        const xmlService = new XmlService();
        const xmlObj = await xmlService.parseXml(outputDir);
        console.dir(xmlObj.nfeProc.NFe.infNFe.infAdic, { depth: null });
        const adic = xmlObj.nfeProc.NFe.infNFe.infAdic?.infCpl;
        console.log("Adic: ", adic)
        console.log("Verificando padrão Pedido");
        const pedidosXML: string[] = [];

        for (const pattern of PATTERN_PEDIDO) {
          const pedidoMatch = adic?.match(pattern);

          if (pedidoMatch) {
            const pedidos = pedidoMatch?.[1]
              .split(/[\/\s]+/)
              .map((p) => p.trim())
              .filter(Boolean);
            pedidosXML.push(...pedidos);
            console.log(
              "Pedidos match XML:",
              pedidosXML.map((p) => p),
            );
          }
        }
        console.log("---------------------------------------");
        console.log("Verificando padrão Contrato");
        for (const pattern of PATTERN_CONTRATO) {
          const contratoMatch = adic?.match(pattern);
          if (contratoMatch) {
            console.log("Contrato match:", contratoMatch[0]);
          }
        }
        console.log("---------------------------------------");
        console.log("Verificando valor XML");
        const total = xmlObj.nfeProc.NFe.infNFe.total.vNFTot ?? xmlObj.nfeProc.NFe.infNFe.total.ICMSTot.vNF;
        console.log("Valor total:", total);
        console.log("---------------------------------------");
        console.log("Validando Pedidos");

        function normalizarPedidos(arr: string[]) {
          return [...new Set(arr)].sort();
        }

        function compararPedidos(...arrays: string[][]) {
          const base = JSON.stringify(normalizarPedidos(arrays[0]));

          return arrays.every(
            (arr) => JSON.stringify(normalizarPedidos(arr)) === base,
          );
        }

        const validaPedido = compararPedidos(
          pedidosSolicitacao,
          pedidosXML,
          pedidosSmarkets,
        );

        console.log("Pedido iguais em Solicitação, XML e Smarkets: ", validaPedido);
      } catch (e) {
        console.error(e);
      }
      const processo: ValidaProcessoSchema = {
        pedidosSolicitacao: pedidosSolicitacao,
        pedidosSmarkets: pedidosUnicos,
        // valorComp: valorPagoMatch[1],
        // pedidosXML: pedidosXML,
        // contratoXML: contratoMatch,
        // valorXML: total,
        // validaPedido: validaPedido,
      };

      return processo;
    }
    const processo: ValidaProcessoSchema = {
      pedidosSolicitacao: ["pedidosSolicitacao"],
      pedidosSmarkets: ["pedidosUnicos"],
      valorComp: ["0"],
      // pedidosXML: pedidosXML,
      // contratoXML: contratoMatch,
      // valorXML: total,
      // validaPedido: validaPedido,
    };
    
    return processo;
  }
}
