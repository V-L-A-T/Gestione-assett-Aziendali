import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { format } from "date-fns";
import { it } from "date-fns/locale";

export const generateAssignmentPDF = (data: {
  beni: Array<{
    categoria: string;
    modello: string;
    seriale: string;
    numeroTelefono?: string;
    imei?: string;
    descrizione?: string;
    note?: string;
    operatore?: string;
    pin?: string;
    puk?: string;
    iccid?: string;
    nmu?: string;
  }>;
  nome: string;
  data: Date;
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

  // Oggetto con numero richiesta sulla stessa riga
  doc.setFont("helvetica", "bold");
  const oggettoText = `Oggetto: assegnazione beni aziendali ${data.numeroRichiesta}`;
  doc.text(oggettoText, margin, y);
  y += 15;

  // Testo principale
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  
  // Testo iniziale
  doc.text("Con la presente Le vengono assegnati i seguenti beni:", margin, y);
  y += 10;

  // Elenco dei beni con etichette
  data.beni.forEach((bene, index) => {
    // Categoria
    const categoriaText = `• Categoria: ${bene.categoria}`;
    doc.setFont("helvetica", "bold");
    doc.text(categoriaText, margin, y);
    y += 8;

    // Modello
    if (bene.modello) {
      const modelloText = `  Modello: ${bene.modello}`;
      doc.setFont("helvetica", "normal");
      doc.text(modelloText, margin, y);
      y += 8;
    }

    // Seriale
    if (bene.seriale) {
      const serialeText = `  Seriale: ${bene.seriale}`;
      doc.setFont("helvetica", "normal");
      doc.text(serialeText, margin, y);
      y += 8;
    }

    // IMEI
    if (bene.imei) {
      const imeiText = `  IMEI: ${bene.imei}`;
      doc.setFont("helvetica", "normal");
      doc.text(imeiText, margin, y);
      y += 8;
    }

    // Numero di telefono
    if (bene.numeroTelefono) {
      const telefonoText = `  Numero di Telefono: ${bene.numeroTelefono}`;
      doc.setFont("helvetica", "normal");
      doc.text(telefonoText, margin, y);
      y += 8;
    }

    // Descrizione
    if (bene.descrizione) {
      const descrizioneText = `  Descrizione: ${bene.descrizione}`;
      doc.setFont("helvetica", "normal");
      doc.text(descrizioneText, margin, y);
      y += 8;
    }

    // Note
    if (bene.note) {
      const noteText = `  Note: ${bene.note}`;
      doc.setFont("helvetica", "normal");
      doc.text(noteText, margin, y);
      y += 8;
    }

    // Campi specifici per SIM
    if (bene.categoria === "SIM") {
      if (bene.operatore) {
        const operatoreText = `  Operatore: ${bene.operatore}`;
        doc.setFont("helvetica", "normal");
        doc.text(operatoreText, margin, y);
        y += 8;
      }
      if (bene.pin) {
        const pinText = `  PIN: ${bene.pin}`;
        doc.setFont("helvetica", "normal");
        doc.text(pinText, margin, y);
        y += 8;
      }
      if (bene.puk) {
        const pukText = `  PUK: ${bene.puk}`;
        doc.setFont("helvetica", "normal");
        doc.text(pukText, margin, y);
        y += 8;
      }
      if (bene.iccid) {
        const iccidText = `  ICCID: ${bene.iccid}`;
        doc.setFont("helvetica", "normal");
        doc.text(iccidText, margin, y);
        y += 8;
      }
      if (bene.nmu) {
        const nmuText = `  NMU: ${bene.nmu}`;
        doc.setFont("helvetica", "normal");
        doc.text(nmuText, margin, y);
        y += 8;
      }
    }

    y += 2;
  });

  y += 5;
  
  // Condizioni
  const conditions = [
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

  conditions.forEach((line) => {
    if (y > 270) {
      doc.addPage();
      y = 30;
    }
    
    if (line.startsWith("a.") || line.startsWith("b.") || line.startsWith("c.") || 
        line.startsWith("d.") || line.startsWith("e.") || line.startsWith("f.")) {
      doc.setFont("helvetica", "normal");
      doc.text(line, margin, y);
    } else if (line === "") {
      y += 4;
      return;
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

  // Salvataggio con nome specifico
  const fileName = `Assegnazione_${data.nome.replace(/\s+/g, '_')}.pdf`;
  doc.save(fileName);
};

export const generateReturnPDF = (data: {
  beni: Array<{
    categoria: string;
    modello: string;
    seriale: string;
    numeroTelefono?: string;
    imei?: string;
    descrizione?: string;
    note?: string;
    operatore?: string;
    pin?: string;
    puk?: string;
    iccid?: string;
    nmu?: string;
  }>;
  nome: string;
  data: Date;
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

  // Oggetto con numero richiesta sulla stessa riga
  doc.setFont("helvetica", "bold");
  const oggettoText = `Oggetto: restituzione beni aziendali ${data.numeroRichiesta}`;
  doc.text(oggettoText, margin, y);
  y += 15;

  // Testo principale
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  
  // Testo iniziale
  doc.text("Con la presente Le confermiamo la restituzione dei seguenti beni:", margin, y);
  y += 10;

  // Elenco dei beni con etichette
  data.beni.forEach((bene, index) => {
    // Categoria
    const categoriaText = `• Categoria: ${bene.categoria}`;
    doc.setFont("helvetica", "bold");
    doc.text(categoriaText, margin, y);
    y += 8;

    // Modello
    if (bene.modello) {
      const modelloText = `  Modello: ${bene.modello}`;
      doc.setFont("helvetica", "normal");
      doc.text(modelloText, margin, y);
      y += 8;
    }

    // Seriale
    if (bene.seriale) {
      const serialeText = `  Seriale: ${bene.seriale}`;
      doc.setFont("helvetica", "normal");
      doc.text(serialeText, margin, y);
      y += 8;
    }

    // IMEI
    if (bene.imei) {
      const imeiText = `  IMEI: ${bene.imei}`;
      doc.setFont("helvetica", "normal");
      doc.text(imeiText, margin, y);
      y += 8;
    }

    // Numero di telefono
    if (bene.numeroTelefono) {
      const telefonoText = `  Numero di Telefono: ${bene.numeroTelefono}`;
      doc.setFont("helvetica", "normal");
      doc.text(telefonoText, margin, y);
      y += 8;
    }

    // Descrizione
    if (bene.descrizione) {
      const descrizioneText = `  Descrizione: ${bene.descrizione}`;
      doc.setFont("helvetica", "normal");
      doc.text(descrizioneText, margin, y);
      y += 8;
    }

    // Note
    if (bene.note) {
      const noteText = `  Note: ${bene.note}`;
      doc.setFont("helvetica", "normal");
      doc.text(noteText, margin, y);
      y += 8;
    }

    // Campi specifici per SIM
    if (bene.categoria === "SIM") {
      if (bene.operatore) {
        const operatoreText = `  Operatore: ${bene.operatore}`;
        doc.setFont("helvetica", "normal");
        doc.text(operatoreText, margin, y);
        y += 8;
      }
      if (bene.pin) {
        const pinText = `  PIN: ${bene.pin}`;
        doc.setFont("helvetica", "normal");
        doc.text(pinText, margin, y);
        y += 8;
      }
      if (bene.puk) {
        const pukText = `  PUK: ${bene.puk}`;
        doc.setFont("helvetica", "normal");
        doc.text(pukText, margin, y);
        y += 8;
      }
      if (bene.iccid) {
        const iccidText = `  ICCID: ${bene.iccid}`;
        doc.setFont("helvetica", "normal");
        doc.text(iccidText, margin, y);
        y += 8;
      }
      if (bene.nmu) {
        const nmuText = `  NMU: ${bene.nmu}`;
        doc.setFont("helvetica", "normal");
        doc.text(nmuText, margin, y);
        y += 8;
      }
    }

    y += 2;
  });

  y += 5;
  
  // Condizioni
  const conditions = [
    "Il dipendente dichiara di restituire i beni aziendali alle seguenti condizioni:",
    "",
    "a. i beni sono restituiti entro la fine del rapporto di lavoro;",
    "b. i beni sono restituiti in buone condizioni, salvo il normale deterioramento d'uso;",
    "c. il dipendente dichiara di aver restituito tutti i beni aziendali assegnati;",
    "d. la società prende atto della restituzione dei beni sopra indicati;",
    "e. con la presente restituzione, si intende estinto ogni diritto o pretesa relativamente ai beni restituiti."
  ];

  conditions.forEach((line) => {
    if (y > 270) {
      doc.addPage();
      y = 30;
    }
    
    if (line.startsWith("a.") || line.startsWith("b.") || line.startsWith("c.") || 
        line.startsWith("d.") || line.startsWith("e.")) {
      doc.setFont("helvetica", "normal");
      doc.text(line, margin, y);
    } else if (line === "") {
      y += 4;
      return;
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

  // Salvataggio con nome specifico
  const fileName = `Restituzione_${data.nome.replace(/\s+/g, '_')}.pdf`;
  doc.save(fileName);
};