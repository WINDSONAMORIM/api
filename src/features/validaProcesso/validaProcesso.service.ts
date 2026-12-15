import { ZipService } from "../../shared/zip/zip.service.js";
import { XmlService } from "../../shared/xml/xml.service.js";
import { PATTERN_PEDIDO } from "../../shared/xml/patterns/pedido.patterns.js";
import { PATTERN_CONTRATO } from "../../shared/xml/patterns/contrato.patterns.js";
import { PdfService } from "../../shared/pdf/pdf.service.js";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";
import { PATTERN_COMPROVANTE } from "../../shared/pdf/patterns/comprovante.patterns.js";
import { PATTERN_SOLICITACAO } from "../../shared/pdf/patterns/solicitacao.patterns.js";
import { PATTERN_PEDIDO_SMARKETS } from "../../shared/pdf/patterns/pedido.patterns.js";
import { verifiArchives } from "../../shared/directory/directory.js";
import { PATTERN_COTACAO } from "../../shared/xml/patterns/cotacao.patterns.js";

export interface ValidaProcessoSchema {
  pedidosSolicitacao?: string[];
  pedidosSmarkets?: string[];
  valorComp?: number;
  pedidosXML?: string[];
  contratoXML?: string;
  valorXML?: number;
  validaPedido?: boolean;
  validaValor?: boolean;
}

export class ValidaProcessoService {
  async validaProcesso(processo: string): Promise<ValidaProcessoSchema> {
    const file = Buffer.from(processo, "base64");
    console.log("ValidaProcessoService");
    console.log("---------------------------------------");
    const zipService = new ZipService();
    const outputDir = await zipService.extractZip(file);
    const temXml = await verifiArchives(outputDir);

    if (temXml) {
      const validaPdf = await this.validaProcessoPDF(outputDir);
      const validaXml = await this.validaProcessoXML(outputDir);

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
        validaPdf.pedidosSolicitacao ?? [],
        validaXml.pedidosXML ?? [],
        validaPdf.pedidosSmarkets ?? [],
      );
      const validaValor = validaPdf.valorComp === validaXml.valorXML;

      if (validaValor) {
        console.log("Valor XML e PDF são iguais:", validaXml.valorXML);
      }

      console.log(
        "Pedido iguais em Solicitação, XML e Smarkets: ",
        validaPedido,
      );

      const processo: ValidaProcessoSchema = {
        pedidosSolicitacao: validaPdf.pedidosSolicitacao,
        pedidosSmarkets: validaPdf.pedidosSmarkets,
        valorComp: validaPdf.valorComp,
        pedidosXML: validaXml.pedidosXML,
        contratoXML: validaXml.contratoXML,
        valorXML: validaXml.valorXML,
        validaPedido: validaPedido,
        validaValor: validaValor,
      };

      return processo;
    }
    return {
      pedidosSolicitacao: ["pedidosSolicitacao"],
      pedidosSmarkets: ["pedidosUnicos"],
      valorComp: 0,
      validaValor: false,
    };
  }

  async validaProcessoPDF(outputDir: string): Promise<ValidaProcessoSchema> {
    const pdf: ValidaProcessoSchema = {
      pedidosSolicitacao: ["pedidosSolicitacao"],
      pedidosSmarkets: ["pedidosUnicos"],
      valorComp: 0,
    };

    try {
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
            console.log(
              "Numero do pedido na solicitacao match",
              pedidosSolicitacao,
            );
            break;
          }
        }
      }
      console.log("Verificando padrão Cotacao");
      const cotacoes: string[] = [];
      for (let pageNum = 1; pageNum <= pdfObj.numPages; pageNum++) {
        const page = await pdfObj.getPage(pageNum);
        const contentPages = await page.getTextContent();
        const texto = contentPages.items
          .map((item: any) => item.str)
          .join(" ")
          .replace(/\s+/g, " ");
          for (const pattern of PATTERN_COTACAO) {
            const cotacaoMatch = texto.match(pattern);
            if (cotacaoMatch) {
              if(!cotacoes.some(c => c === cotacaoMatch[1])) {
                console.log("Cotação match:", cotacaoMatch[1]);
                cotacoes.push(cotacaoMatch[1]);
              }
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

      for (const pattern of PATTERN_COMPROVANTE) {
        const valorPagoMatch = textoComp.match(pattern);
        if (valorPagoMatch) {
          console.log("Valor pago match", valorPagoMatch[1]);
          pdf.valorComp = parseFloat(valorPagoMatch[1].replace(".", "").replace(",", "."));
        }
      }
      return {
        pedidosSolicitacao: pedidosSolicitacao,
        pedidosSmarkets: pedidosUnicos,
        valorComp: pdf.valorComp,
      };
    } catch (e) {
      console.error("Erro ao validar Pdf:", e);
      throw e;
    }
  }

  async validaProcessoXML(outputDir: string): Promise<ValidaProcessoSchema> {
    const xml: ValidaProcessoSchema = {
      pedidosXML: [],
      contratoXML: "",
      valorXML: 0,
    };
    console.log("Verificação em XML");
    try {
      const xmlService = new XmlService();
      const xmlObj = await xmlService.parseXml(outputDir);
      const adic = xmlObj.nfeProc.NFe.infNFe.infAdic?.infCpl;

      for (const pattern of PATTERN_PEDIDO) {
        const pedidoMatch = adic?.match(pattern);

        if (pedidoMatch) {
          const pedidos = pedidoMatch?.[1]
            .split(/[\/\s]+/)
            .map((p) => p.trim())
            .filter(Boolean);
          xml.pedidosXML?.push(...pedidos);
          console.log(
            "Pedidos match XML:",
            xml.pedidosXML?.map((p) => p),
          );
        }
      }
      console.log("Verificando padrão Contrato");
      for (const pattern of PATTERN_CONTRATO) {
        const contratoMatch = adic?.match(pattern);
        if (contratoMatch) {
          console.log("Contrato match:", contratoMatch[0]);
          xml.contratoXML = contratoMatch[0];
        }
      }
      console.log("---------------------------------------");
      console.log("Verificando valor XML");
      xml.valorXML =
        xmlObj.nfeProc.NFe.infNFe.total.vNFTot ??
        xmlObj.nfeProc.NFe.infNFe.total.ICMSTot.vNF;
      console.log("Valor total:", xml.valorXML);
      return {
        pedidosXML: xml.pedidosXML,
        contratoXML: xml.contratoXML,
        valorXML: xml.valorXML,
      };
    } catch (e) {
      console.error("Erro ao validar XML:", e);
      throw e;
    }
  }
}