import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { format } from "date-fns";
import { it } from "date-fns/locale";

// Interfaccia per la configurazione avanzata del PDF
interface PDFConfig {
  fontFamily?: string;
  fontSize?: number;
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  lineHeight?: number;
  margins?: {
    top?: number;
    bottom?: number;
    left?: number;
    right?: number;
  };
}

// Funzione per ottenere la configurazione avanzata salvata
const getPDFConfig = (): PDFConfig => {
  const savedConfig = localStorage.getItem('pdfBuilderConfig');
  if (savedConfig) {
    try {
      return JSON.parse(savedConfig);
    } catch (e) {
      console.error('Errore nel caricamento della configurazione PDF:', e);
    }
  }
  
  // Configurazione di default
  return {
    fontFamily: 'helvetica',
    fontSize: 11,
    textAlign: 'left',
    lineHeight: 1.5,
    margins: {
      top: 20,
      bottom: 20,
      left: 20,
      right: 20
    }
  };
};

// Funzione per ottenere il testo personalizzato o quello di default
const getAssignmentText = (): string => {
  const savedText = localStorage.getItem('pdfAssignmentText');
  return savedText || `Con la presente Le vengono assegnati i seguenti beni:

I beni le vengono consegnati alle seguenti condizioni:

a. l'uso si intende autorizzato per tutta la durata del rapporto di lavoro;
b. il bene sopra descritto deve servire esclusivamente per adempiere le mansioni lavorative assegnate
c. il dipendente si obbliga a conservare e a custodire il bene in oggetto con cura e massima
   diligenza, ed a non cedere neppure temporaneamente l'uso del bene sopra individuato a terzi, né a titolo gratuito, né a
   titolo oneroso, e di restituire lo stesso entro il termine di cui alla lett. a), nello stato attuale,
   salvo il normale deterioramento d'uso;
d. sono a carico della società gli oneri di riparazione e le spese derivanti dall'utilizzo del suddetto
   bene
e. Il bene assegnato è, e resterà, di esclusiva proprietà della società; la lettura ed approvazione
   del presente documento, dunque, rappresenta la rinuncia a qualsiasi tipo di rivalsa sul bene stesso;
f. Tutto il traffico sviluppato di qualsiasi natura (SMS, voce, internet, ecc…) verso qualsiasi
   direttrice/destinazione è integralmente sotto la responsabilità dell'assegnatario che, accettando
   la presente, si assume tutte le responsabilità derivanti dall'utilizzo dei servizi connessi.`;
};

const getReturnText = (): string => {
  const savedText = localStorage.getItem('pdfReturnText');
  return savedText || `Con la presente Le confermiamo la restituzione dei seguenti beni:

Il dipendente dichiara di restituire i beni aziendali alle seguenti condizioni:

a. i beni sono restituiti entro la fine del rapporto di lavoro;
b. i beni sono restituiti in buone condizioni, salvo il normale deterioramento d'uso;
c. il dipendente dichiara di aver restituito tutti i beni aziendali assegnati;
d. la società prende atto della restituzione dei beni sopra indicati;
e. con la presente restituzione, si intende estinto ogni diritto o pretesa relativamente ai beni restituiti.`;
};

// Funzione helper per sostituire tutti i tag nel testo
const replaceAllTags = (text: string, data: any): string => {
  let processedText = text;
  
  // Prima sostituisci i tag speciali per le liste di beni
  if (processedText.includes('#Elenco_Beni')) {
    const elencoBeni = data.beni.map((bene: any, index: number) => `
• Bene ${index + 1}: ${bene.categoria}
  - Modello: ${bene.modello || 'N/A'}
  - Seriale: ${bene.seriale || 'N/A'}${bene.imei ? `
  - IMEI: ${bene.imei}` : ''}${bene.numeroTelefono ? `
  - Telefono: ${bene.numeroTelefono}` : ''}${bene.operatore ? `
  - Operatore: ${bene.operatore}` : ''}${bene.pin ? `
  - PIN: ${bene.pin}` : ''}${bene.puk ? `
  - PUK: ${bene.puk}` : ''}${bene.iccid ? `
  - ICCID: ${bene.iccid}` : ''}${bene.note ? `
  - Note: ${bene.note}` : ''}
    `).join('\n');
    processedText = processedText.replace(/#Elenco_Beni/g, elencoBeni);
  }
  
  // Tag per tabella beni in formato testo
  if (processedText.includes('#Tabella_Beni')) {
    const tabellaBeni = `
TABELLA BENI ASSEGNATI:
${'='.repeat(50)}
${data.beni.map((bene: any, index: number) => `
${index + 1}. ${bene.categoria} - ${bene.modello || 'N/A'} - S/N: ${bene.seriale || 'N/A'}
   Note: ${bene.note || 'N/A'}
`).join('')}${'='.repeat(50)}
    `;
    processedText = processedText.replace(/#Tabella_Beni/g, tabellaBeni);
  }
  
  // Ora sostituisci i tag singoli (usando il primo bene come riferimento)
  return processedText
    .replace(/#Categoria/g, data.beni[0]?.categoria || 'Categoria non specificata')
    .replace(/#Modello/g, data.beni[0]?.modello || '')
    .replace(/#Seriale/g, data.beni[0]?.seriale || '')
    .replace(/#M\/T/g, data.beni[0]?.mt || data.beni[0]?.operatore || '')
    .replace(/#Descrizione/g, data.beni[0]?.descrizione || '')
    .replace(/#IMEI 1/g, data.beni[0]?.imei1 || data.beni[0]?.imei || '')
    .replace(/#IMEI 2/g, data.beni[0]?.imei2 || '')
    .replace(/#Numero di Telefono/g, data.beni[0]?.numeroTelefono || '')
    .replace(/#PIN/g, data.beni[0]?.pin || '')
    .replace(/#PUK/g, data.beni[0]?.puk || '')
    .replace(/#ICCID/g, data.beni[0]?.iccid || '')
    .replace(/#NMU/g, data.beni[0]?.nmu || '')
    .replace(/#Nome_Dipendente/g, data.nome || '')
    .replace(/#Nome/g, data.nome?.split(' ')[0] || '')
    .replace(/#Cognome/g, data.nome?.split(' ').slice(1).join(' ') || '')
    .replace(/#C\/F/g, data.codiceFiscale || '')
    .replace(/#Data_Assegnazione/g, format(data.data, "PPP", { locale: it }))
    .replace(/#Numero_Richiesta/g, data.numeroRichiesta || '')
    .replace(/#Prot/g, data.numeroRichiesta || '')
    .replace(/#Operatore/g, data.beni[0]?.operatore || '')
    .replace(/#Fornitore/g, data.beni[0]?.fornitore || '')
    .replace(/#Numero_Fattura/g, data.beni[0]?.numeroFattura || '')
    .replace(/#Sede/g, data.sede || '')
    .replace(/#Area/g, data.area || '')
    .trim();
};

// Funzione per applicare la configurazione avanzata al documento
const applyAdvancedFormatting = (doc: jsPDF, config: PDFConfig, text: string, data: any, startY: number): number => {
  const pageWidth = doc.internal.pageSize.width;
  const margin = config.margins?.left || 20;
  const maxWidth = pageWidth - (config.margins?.left || 20) - (config.margins?.right || 20);
  let y = startY;

  // Applica font e dimensioni
  const fontMap: {[key: string]: string} = {
    'helvetica': 'helvetica',
    'times': 'times',
    'courier': 'courier'
  };
  
  doc.setFont(fontMap[config.fontFamily || 'helvetica'] || 'helvetica');
  doc.setFontSize(config.fontSize || 11);
  doc.setLineHeightFactor(config.lineHeight || 1.5);

  // Processa il testo con sostituzione tag
  const processedText = replaceAllTags(text, data);
  const lines = processedText
    .replace(/\|/g, '\n') // Sostituisce il simbolo "|" con un accapo
    .split('\n');
  
  lines.forEach((line) => {
    if (y > doc.internal.pageSize.height - (config.margins?.bottom || 20)) {
      doc.addPage();
      y = config.margins?.top || 20;
    }
    
    if (line.trim() === '') {
      y += (config.fontSize || 11) * 0.5;
    } else {
      let x = margin;
      if (config.textAlign === 'center') {
        x = pageWidth / 2;
      } else if (config.textAlign === 'right') {
        x = pageWidth - (config.margins?.right || 20);
      }
      
      const splitLines = doc.splitTextToSize(line, maxWidth);
      splitLines.forEach((splitLine: string) => {
        if (y > doc.internal.pageSize.height - (config.margins?.bottom || 20)) {
          doc.addPage();
          y = config.margins?.top || 20;
        }
        doc.text(splitLine, x, y, { 
          align: config.textAlign === 'justify' ? undefined : config.textAlign 
        });
        y += (config.fontSize || 11) * (config.lineHeight || 1.5);
      });
    }
  });

  return y;
};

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
    fornitore?: string;
    numeroFattura?: string;
  }>;
  nome: string;
  data: Date;
  numeroRichiesta: string;
  sede?: string;
  area?: string;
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

  // Testo principale con configurazione avanzata
  const config = getPDFConfig();
  const assignmentText = getAssignmentText();
  y = applyAdvancedFormatting(doc, config, assignmentText, data, y);

  // Elenco dei beni
  data.beni.forEach((bene, index) => {
    // Controlla se serve una nuova pagina
    if (y > 270) {
      doc.addPage();
      y = 30;
    }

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
    fornitore?: string;
    numeroFattura?: string;
  }>;
  nome: string;
  data: Date;
  numeroRichiesta: string;
  sede?: string;
  area?: string;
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

  // Testo principale con configurazione avanzata
  const config = getPDFConfig();
  const returnText = getReturnText();
  y = applyAdvancedFormatting(doc, config, returnText, data, y);

  // Elenco dei beni
  data.beni.forEach((bene, index) => {
    // Controlla se serve una nuova pagina
    if (y > 270) {
      doc.addPage();
      y = 30;
    }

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

  // Data
  y += 15;
  doc.setFont("helvetica", "normal");
  doc.text(`Data, ${format(data.data, "PPP", { locale: it })}`, margin, y);

  // Salvataggio con nome specifico
  const fileName = `Restituzione_${data.nome.replace(/\s+/g, '_')}.pdf`;
  doc.save(fileName);
};
