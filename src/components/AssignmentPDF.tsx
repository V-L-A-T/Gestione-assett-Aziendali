import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { format } from "date-fns";
import { it } from "date-fns/locale";

export const generateAssignmentPDF = (data: {
  categoria: string;
  modello: string;
  seriale: string;
  note?: string;
  nome: string;
  data: Date;
  numeroTelefono?: string;
  imei?: string;
  descrizione?: string;
  numeroRichiesta: string;
}) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.width;
  const margin = 20;
  let y = 30;

  // Intestazione
  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  doc.text("Gent.sig.", margin, y);
  y += 10;
  
  // Nome del destinatario
  doc.setFont("helvetica", "bold");
  doc.text(data.nome, margin, y);
  y += 15;

  // Oggetto
  doc.setFont("helvetica", "bold");
  doc.text("Oggetto: assegnazione beni aziendali", margin, y);
  y += 5;
  doc.setFont("helvetica", "normal");
  doc.text(data.numeroRichiesta, margin + 85, y);
  y += 15;

  // Testo principale
  doc.setFont("helvetica", "normal");
  const text = [
    `Con la presente Le viene assegnato un`,
    "",
    `• ${data.categoria}, ${data.modello}, ${data.seriale}${data.numeroTelefono ? ", " + data.numeroTelefono : ""}${data.imei ? ", " + data.imei : ""}${data.descrizione ? ", " + data.descrizione : ""}${data.note ? ", " + data.note : ""}`,
    "",
    "I beni le vengono consegnati alle seguenti condizioni:",
    "",
    "a. l’uso si intende autorizzato per tutta la durata del rapporto di lavoro;",
    "b. il bene sopra descritto deve servire esclusivamente per adempiere le mansioni lavorative assegnate",
    "c. il dipendente si obbliga a conservare e a custodire il bene in oggetto con cura e massima",
    "   diligenza, ed a non destinarlo ad altri usi che non siano quelli sopra previsti, a non cedere",
    "   neppure temporaneamente l’uso del bene sopra individuato a terzi, né a titolo gratuito, né a",
    "   titolo oneroso, e di restituire lo stesso entro il termine di cui alla lett. a), nello stato attuale,",
    "   salvo il normale deterioramento d’uso;",
    "d. sono a carico della società gli oneri di riparazione e le spese derivanti dall’utilizzo del suddetto",
    "   bene",
    "e. Il bene assegnato è, e resterà, di esclusiva proprietà della società; la lettura ed approvazione",
    "   del presente documento, dunque, rappresenta la rinuncia a qualsiasi tipo di rivalsa sul bene stesso;",
    "f. Tutto il traffico sviluppato di qualsiasi natura (SMS, voce, internet, ecc…) verso qualsiasi",
    "   direttrice/destinazione è integralmente sotto la responsabilità dell’assegnatario che, accettando",
    "   la presente, si assume tutte le responsabilità derivanti dall’utilizzo dei servizi connessi."
  ];

  doc.setFontSize(11);
  text.forEach((line) => {
    if (line.startsWith("•") || line.startsWith("a.") || line.startsWith("b.") || line.startsWith("c.") || 
        line.startsWith("d.") || line.startsWith("e.") || line.startsWith("f.")) {
      doc.setFont("helvetica", "normal");
      doc.text(line, margin, y);
    } else {
      doc.setFont("helvetica", "normal");
      doc.text(line, margin, y);
    }
    y += 8;
  });

  // Data
  y += 15;
  doc.setFont("helvetica", "normal");
  doc.text(`Data, ${format(data.data, "PPP", { locale: it })}`, margin, y);

  doc.save(`assegnazione_${data.seriale}.pdf`);
};