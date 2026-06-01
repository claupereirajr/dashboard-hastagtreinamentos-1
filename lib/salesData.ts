import * as XLSX from "xlsx";
import path from "path";
import fs from "fs";

export interface Transaction {
  ID_Pedido: string;
  Data: string; // YYYY-MM-DD
  Categoria: string;
  Produto: string;
  Quantidade: number;
  Preco_Unitario: number;
  Desconto_Pct: number;
  Valor_Total: number;
  Custo_Total: number;
  Lucro: number;
  Frete: number;
  Canal_Venda: string;
  Regiao: string;
  Forma_Pagamento: string;
  Vendedor: string;
}

const globalForSales = globalThis as unknown as {
  cachedData: Transaction[] | null;
};

if (!globalForSales.cachedData) {
  globalForSales.cachedData = null;
}

export function getSalesData(): Transaction[] {
  if (globalForSales.cachedData) {
    return globalForSales.cachedData;
  }

  const filePath = path.join(process.cwd(), "assets", "base.xlsx");
  
  if (!fs.existsSync(filePath)) {
    throw new Error(`Arquivo base.xlsx não encontrado no caminho: ${filePath}`);
  }

  const fileBuffer = fs.readFileSync(filePath);
  const workbook = XLSX.read(fileBuffer, { type: "buffer", cellDates: true });
  
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  
  // Converte a planilha em JSON
  const rawRows = XLSX.utils.sheet_to_json<any>(worksheet);

  const parsed: Transaction[] = rawRows.map((row) => {
    // Processamento e formatação da data
    let dateStr = "";
    if (row.Data instanceof Date) {
      // Compensa o timezone para pegar a data correta UTC/Local da planilha
      const dateObj = new Date(row.Data.getTime() + row.Data.getTimezoneOffset() * 60000);
      dateStr = dateObj.toISOString().split("T")[0];
    } else if (typeof row.Data === "string") {
      dateStr = row.Data.split("T")[0];
    } else if (typeof row.Data === "number") {
      // Em casos raros de número serial do Excel
      const dateObj = new Date((row.Data - 25569) * 86400 * 1000);
      dateStr = dateObj.toISOString().split("T")[0];
    } else {
      dateStr = "2025-01-01"; // fallback seguro
    }

    return {
      ID_Pedido: String(row.ID_Pedido || ""),
      Data: dateStr,
      Categoria: String(row.Categoria || ""),
      Produto: String(row.Produto || ""),
      Quantidade: Number(row.Quantidade || 0),
      Preco_Unitario: Number(row.Preco_Unitario || 0),
      Desconto_Pct: Number(row.Desconto_Pct || 0),
      Valor_Total: Number(row.Valor_Total || 0),
      Custo_Total: Number(row.Custo_Total || 0),
      Lucro: Number(row.Lucro || 0),
      Frete: Number(row.Frete || 0),
      Canal_Venda: String(row.Canal_Venda || ""),
      Regiao: String(row.Regiao || ""),
      Forma_Pagamento: String(row.Forma_Pagamento || ""),
      Vendedor: String(row.Vendedor || ""),
    };
  });

  globalForSales.cachedData = parsed;
  return parsed;
}
