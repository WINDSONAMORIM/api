import { xlxsParseJson } from "../../shared/xlsx/xlsx.service.js";
import { RelatorioWebsaassExcelRow } from "../../types/rowTableWebsaass.js";
import { RealizadoService } from "../realizado/realizado.service.js";

export class ImportDataService{
    constructor (private realizadoService : RealizadoService){}
    async importDataService(file: Buffer){
        const {data} = await xlxsParseJson<RelatorioWebsaassExcelRow>(file);
        let valor = 0
        data.map(d => {
            if(d.VALOR_LIQUIDO_PARCELA === null){
                console.log(d)
            }else{
                valor += Number(d.VALOR_LIQUIDO_PARCELA)
            }
        })
        console.log(valor)       
        return await this.realizadoService.importRealizado(data);  
        // return await this.realizadoService.mapperRealizado(data);         
    }   
}