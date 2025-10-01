// pdfGenerator.ts
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { DatabaseManager } from "@/lib/database/DatabaseManager";

export interface PDFData {
  protocolNumber: string;
  items: Array<{
    category: string;
    model: string;
    serial: string;
    mt: string;
    description: string;
    imei1: string;
    imei2: string;
    phoneNumber: string;
    pin: string;
    puk: string;
    iccid: string;
    nmu: string;
  }>;
}

export const generatePDF = async (protocolNumber: string): Promise<Buffer> => {
  const dbManager = new DatabaseManager();
  const data: PDFData = await dbManager.getPDFData(protocolNumber);

  const doc = new jsPDF();

  // Title
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text(`Oggetto: restituzione beni aziendali N° ${data.protocolNumber}`, 20, 20);

  // Introduction
  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  doc.text(
    "Gentile,\n\nal fine di consentirLe lo svolgimento delle attività lavorative, Le vengono assegnati i seguenti beni aziendali, di proprietà della Ricca IT:",
    20,
    30
  );

  // Items Table
  const tableBody = data.items.map((item, index) => [
    `${index + 1}`,
    item.category,
    item.model,
    item.serial,
    item.mt,
    item.description,
    item.imei1,
    item.imei2,
    item.phoneNumber,
    item.pin,
    item.puk,
    item.iccid,
    item.nmu,
  ]);

  autoTable(doc, {
    startY: 50,
    head: [
      [
        "#",
        "Categoria",
        "Modello",
        "Seriale",
        "M/T",
        "Descrizione",
        "IMEI 1",
        "IMEI 2",
        "Numero di Telefono",
        "PIN",
        "PUK",
        "ICCID",
        "NMU",
      ],
    ],
    body: tableBody,
  });

  // Footer
  const pageHeight = doc.internal.pageSize.height;
  doc.setFont("helvetica", "italic");
  doc.setFontSize(10);
  doc.text(
    "Alla cessazione del rapporto di lavoro, trasferimento o su richiesta dell’Azienda, il dipendente si impegna a restituire tempestivamente tutti i beni ricevuti.",
    20,
    pageHeight - 30
  );
  doc.text("Firma del Dipendente ___________________________", 20, pageHeight - 20);
  doc.text("Firma del Responsabile _________________________", 20, pageHeight - 10);

  // Return PDF as Buffer
  return Buffer.from(doc.output("arraybuffer"));
};
