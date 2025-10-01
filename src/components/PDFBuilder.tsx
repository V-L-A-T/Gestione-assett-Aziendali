// PDFBuilder.tsx
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

export interface PDFBuilderConfig {
  title?: string;
  header?: string;
  footer?: string;
  content: Array<{
    type: "text" | "table";
    data: string | Array<Array<string>>;
  }>;
}

export class PDFBuilder {
  private doc: jsPDF;

  constructor() {
    this.doc = new jsPDF();
  }

  setTitle(title: string) {
    this.doc.setFont("helvetica", "bold");
    this.doc.setFontSize(16);
    this.doc.text(title, 20, 20);
  }

  setHeader(header: string) {
    this.doc.setFont("helvetica", "normal");
    this.doc.setFontSize(12);
    this.doc.text(header, 20, 30);
  }

  setFooter(footer: string) {
    const pageHeight = this.doc.internal.pageSize.height;
    this.doc.setFont("helvetica", "italic");
    this.doc.setFontSize(10);
    this.doc.text(footer, 20, pageHeight - 10);
  }

  addContent(content: PDFBuilderConfig["content"]) {
    let y = 40;
    content.forEach((item) => {
      if (item.type === "text") {
        this.doc.setFont("helvetica", "normal");
        this.doc.setFontSize(11);
        const lines = this.doc.splitTextToSize(item.data as string, 170);
        lines.forEach((line) => {
          if (y > 270) {
            this.doc.addPage();
            y = 20;
          }
          this.doc.text(line, 20, y);
          y += 10;
        });
      } else if (item.type === "table") {
        autoTable(this.doc, {
          startY: y,
          body: item.data as Array<Array<string>>,
        });
        y = (this.doc as any).lastAutoTable.finalY + 10;
      }
    });
  }

  save(fileName: string) {
    this.doc.save(fileName);
  }
}

export default PDFBuilder;
