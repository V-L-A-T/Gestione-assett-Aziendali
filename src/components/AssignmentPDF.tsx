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
}) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.width;
  const margin = 20;
  let y = 30;

  // Titolo
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.text("Oggetto: assegnazione asset aziendali", margin, y);
  y += 15;

  // Testo principale
  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  const text = [
    `Con la presente Le viene assegnato:`,
    `${data.categoria}, ${data.modello}, Seriale: ${data.seriale}${data.imei ? ", IMEI: " + data.imei : ""}${data.numeroTelefono ? ", Numero: " + data.numeroTelefono : ""}${data.note ? ", Note: " + data.note : ""}`,
    "",
    "L’apparecchio Le viene messo a disposizione ad esclusivo uso aziendale;",
    "b) Lei ha l’obbligo di custodirlo con diligenza e restituirlo qualora dovesse risolversi il rapporto di lavoro.",
    "c) Lei si impegna a rimborsare l’azienda delle spese da sostenere per le riparazioni o il reintegro dell’apparecchio in caso di guasti per uso non conforme o in caso di smarrimento imputabili alla sua persona.",
    "d) In caso di furto, Lei dovrà tempestivamente sporgere denuncia alla pubblica autorità nonché informare contestualmente l’azienda per consentire il blocco immediato del numero telefonico da parte del gestore.",
    "e) In casi di eccezionale gravità e urgenza potrà farne “uso personale“ informando successivamente dell’emergenza l’azienda (l’utilizzo per fini personali non autorizzato o non dettato da gravità e urgenza prevede l’addebito delle relative spese di traffico a Suo carico oltre ad essere passibile di sanzioni disciplinari per inadempienza contrattuale).",
    "f) Il lavoratore dichiara di essere stato informato della possibilità di controllo sul “corretto utilizzo “del cellulare prevalentemente a fini amministrativo/fiscali, ma anche ai fini sanzionatori, ed autorizza fin d’ora il trattamento dei dati nel rispetto del D.Lgs. n. 196/2003."
  ];

  doc.setFontSize(11);
  text.forEach((line) => {
    if (line.startsWith("b) ") || line.startsWith("c) ") || line.startsWith("d) ") || line.startsWith("e) ") || line.startsWith("f) ")) {
      doc.setFont("helvetica", "normal");
      doc.text(line, margin + 5, y);
    } else {
      doc.setFont("helvetica", "bold");
      doc.text(line, margin, y);
    }
    y += 8;
  });

  // Firma
  y += 15;
  doc.setFont("helvetica", "normal");
  doc.text(`Data, ${format(data.data, "PPP", { locale: it })}`, margin, y);
  y += 20;
  doc.text("L’azienda ricca-it", margin, y);
  y += 20;
  doc.text(`Il lavoratore ${data.nome}`, margin, y);

  // Centrare orizzontalmente
  const textWidth = doc.getStringUnitWidth(`Il lavoratore ${data.nome}`) * 11 / 72;
  const x = (pageWidth - textWidth) / 2;
  doc.text(`Il lavoratore ${data.nome}`, x, y);

  doc.save(`assegnazione_${data.seriale}.pdf`);
};