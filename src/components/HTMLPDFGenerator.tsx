import { format } from "date-fns";
import { it } from "date-fns/locale";

interface PDFConfig {
  title: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: 'normal' | 'bold';
  textAlign: 'left' | 'center' | 'right' | 'justify';
  lineHeight: number;
  letterSpacing: number;
  margins: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
}

interface FormData {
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
    mt?: string;
    imei1?: string;
    imei2?: string;
  }>;
  nome: string;
  codiceFiscale?: string;
  data: Date;
  numeroRichiesta: string;
  sede?: string;
  area?: string;
}

// Funzione per sostituire tutti i tag nel testo HTML
const replaceAllTagsHTML = (text: string, data: FormData): string => {
  // Prima sostituisci i tag speciali per le liste di beni
  let processedText = text;
  
  // Tag per elenco completo dei beni
  if (processedText.includes('#Elenco_Beni')) {
    const elencoBeni = data.beni.map((bene, index) => `
      <div style="margin: 15px 0; padding: 10px; border: 1px solid #ddd; border-radius: 5px;">
        <h4>Bene ${index + 1}: ${bene.categoria}</h4>
        <p><strong>Modello:</strong> ${bene.modello || 'N/A'}</p>
        <p><strong>Seriale:</strong> ${bene.seriale || 'N/A'}</p>
        ${bene.imei1 || bene.imei ? `<p><strong>IMEI:</strong> ${bene.imei1 || bene.imei}</p>` : ''}
        ${bene.numeroTelefono ? `<p><strong>Telefono:</strong> ${bene.numeroTelefono}</p>` : ''}
        ${bene.operatore ? `<p><strong>Operatore:</strong> ${bene.operatore}</p>` : ''}
        ${bene.pin ? `<p><strong>PIN:</strong> ${bene.pin}</p>` : ''}
        ${bene.puk ? `<p><strong>PUK:</strong> ${bene.puk}</p>` : ''}
        ${bene.iccid ? `<p><strong>ICCID:</strong> ${bene.iccid}</p>` : ''}
        ${bene.note ? `<p><strong>Note:</strong> ${bene.note}</p>` : ''}
      </div>
    `).join('');
    processedText = processedText.replace(/#Elenco_Beni/g, elencoBeni);
  }
  
  // Tag per tabella beni
  if (processedText.includes('#Tabella_Beni')) {
    const tabellaBeni = `
      <table border="1" style="width: 100%; border-collapse: collapse; margin: 15px 0;">
        <thead>
          <tr style="background: #f5f5f5;">
            <th style="padding: 8px; border: 1px solid #ddd;">Categoria</th>
            <th style="padding: 8px; border: 1px solid #ddd;">Modello</th>
            <th style="padding: 8px; border: 1px solid #ddd;">Seriale</th>
            <th style="padding: 8px; border: 1px solid #ddd;">Note</th>
          </tr>
        </thead>
        <tbody>
          ${data.beni.map(bene => `
            <tr>
              <td style="padding: 8px; border: 1px solid #ddd;">${bene.categoria}</td>
              <td style="padding: 8px; border: 1px solid #ddd;">${bene.modello || 'N/A'}</td>
              <td style="padding: 8px; border: 1px solid #ddd;">${bene.seriale || 'N/A'}</td>
              <td style="padding: 8px; border: 1px solid #ddd;">${bene.note || 'N/A'}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
    processedText = processedText.replace(/#Tabella_Beni/g, tabellaBeni);
  }
  
  // Ora sostituisci i tag singoli (SENZA span con stile blu)
  return processedText
    .replace(/#Categoria/g, `${data.beni[0]?.categoria || 'Categoria non specificata'}`)
    .replace(/#Modello/g, `${data.beni[0]?.modello || ''}`)
    .replace(/#Seriale/g, `${data.beni[0]?.seriale || ''}`)
    .replace(/#M\/T/g, `${data.beni[0]?.mt || ''}`)
    .replace(/#Descrizione/g, `${data.beni[0]?.descrizione || ''}`)
    .replace(/#IMEI 1/g, `${data.beni[0]?.imei1 || data.beni[0]?.imei || ''}`)
    .replace(/#IMEI 2/g, `${data.beni[0]?.imei2 || ''}`)
    .replace(/#Numero di Telefono/g, `${data.beni[0]?.numeroTelefono || ''}`)
    .replace(/#PIN/g, `${data.beni[0]?.pin || ''}`)
    .replace(/#PUK/g, `${data.beni[0]?.puk || ''}`)
    .replace(/#ICCID/g, `${data.beni[0]?.iccid || ''}`)
    .replace(/#NMU/g, `${data.beni[0]?.nmu || ''}`)
    .replace(/#Operatore/g, `${data.beni[0]?.operatore || ''}`)
    .replace(/#Fornitore/g, `${data.beni[0]?.fornitore || ''}`)
    .replace(/#Numero_Fattura/g, `${data.beni[0]?.numeroFattura || ''}`)
    .replace(/#Nome_Dipendente/g, `${data.nome || ''}`)
    .replace(/#Nome/g, `${data.nome?.split(' ')[0] || ''}`)
    .replace(/#Cognome/g, `${data.nome?.split(' ').slice(1).join(' ') || ''}`)
    .replace(/#C\/F/g, `${data.codiceFiscale || ''}`)
    .replace(/#Sede/g, `${data.sede || ''}`)
    .replace(/#Area/g, `${data.area || ''}`)
    .replace(/#Data_Assegnazione/g, `${format(data.data, "PPP", { locale: it })}`)
    .replace(/#Numero_Richiesta/g, `${data.numeroRichiesta || ''}`)
    .replace(/#Prot/g, `${data.numeroRichiesta || ''}`)
    .trim();
};

// Funzione per creare il template HTML usando il testo già processato
const createHTMLTemplate = (processedText: string): string => {
  return `
<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Documento PDF</title>
    <style>
        @media print {
            body { margin: 0; }
            .no-print { display: none; }
            .page-break { page-break-before: always; }
        }
        
        * {
            box-sizing: border-box;
        }
        
        body {
            font-family: Arial, sans-serif;
            color: #333;
            max-width: 210mm;
            margin: 0 auto;
            padding: 20mm;
            background: white;
            line-height: 1.6;
        }
        
        .tag-data {
            background: #e3f2fd;
            padding: 2px 6px;
            border-radius: 3px;
            font-weight: 600;
            color: #1565c0;
            border: 1px solid #bbdefb;
        }
        
        .print-button {
            position: fixed;
            top: 20px;
            right: 20px;
            background: #0066cc;
            color: white;
            border: none;
            padding: 12px 24px;
            border-radius: 5px;
            cursor: pointer;
            font-size: 14px;
            font-weight: 600;
            box-shadow: 0 2px 5px rgba(0,0,0,0.2);
            z-index: 1000;
        }
        
        .print-button:hover {
            background: #0052a3;
        }
        
        @media screen {
            body {
                box-shadow: 0 0 10px rgba(0,0,0,0.1);
                margin: 20px auto;
            }
        }
        
        /* Supporto per tabelle */
        table {
            border-collapse: collapse;
            width: 100%;
            margin: 15px 0;
        }
        
        th, td {
            border: 1px solid #ddd;
            padding: 8px;
            text-align: left;
        }
        
        th {
            background-color: #f2f2f2;
            font-weight: bold;
        }
        
        /* Supporto per liste */
        ul, ol {
            margin: 15px 0;
            padding-left: 25px;
        }
        
        li {
            margin: 5px 0;
        }
        
        /* Supporto per intestazioni */
        h1, h2, h3, h4, h5, h6 {
            margin: 20px 0 10px 0;
            font-weight: bold;
        }
        
        h1 { font-size: 1.8em; }
        h2 { font-size: 1.5em; }
        h3 { font-size: 1.3em; }
        h4 { font-size: 1.1em; }
        
        /* Supporto per paragrafi */
        p {
            margin: 10px 0;
        }
        
        /* Supporto per elementi inline */
        strong, b { font-weight: bold; }
        em, i { font-style: italic; }
        code {
            background: #f4f4f4;
            padding: 2px 4px;
            border-radius: 3px;
            font-family: 'Courier New', monospace;
        }
        
        /* Supporto per div con stili */
        div {
            margin: 10px 0;
        }
    </style>
</head>
<body>
    <button class="print-button no-print" onclick="window.print()">🖨️ Stampa PDF</button>
    
    ${processedText}
    
</body>
</html>`;
};

// Funzione per generare PDF Assegnazione HTML
export const generateAssignmentHTMLPDF = (data: FormData) => {
  console.log('🚀 generateAssignmentHTMLPDF chiamata con dati:', data);
  
  const savedText = localStorage.getItem('pdfAssignmentText');
  
  // Debug: mostra cosa stiamo leggendo dal localStorage
  console.log('🔍 Debug HTMLPDFGenerator:');
  console.log('📄 Testo dal localStorage:', savedText);
  console.log('📊 Dati ricevuti:', data);
  console.log('🔢 Numero richiesta ricevuto:', data.numeroRichiesta);
  
  const customText = savedText || `Oggetto: presa in carico dei beni aziendali #Prot

Gentile #Nome_Dipendente,

al fine di consentirLe lo svolgimento delle attività lavorative, Le vengono assegnati i seguenti beni aziendali, di proprietà della Ricca IT:

#Elenco_Beni

I beni le vengono consegnati alle seguenti condizioni:

a. l'uso si intende autorizzato per tutta la durata del rapporto di lavoro;
b. il bene sopra descritto deve servire esclusivamente per adempiere le mansioni lavorative assegnate;
c. il dipendente si obbliga a conservare e a custodire il bene in oggetto con cura e massima
   diligenza, ed a non cedere neppure temporaneamente l'uso del bene sopra individuato a terzi, né a titolo gratuito, né a
   titolo oneroso, e di restituire lo stesso entro il termine di cui alla lett. a), nello stato attuale,
   salvo il normale deterioramento d'uso;
d. sono a carico della società gli oneri di riparazione e le spese derivanti dall'utilizzo del suddetto
   bene;
e. Il bene assegnato è, e resterà, di esclusiva proprietà della società; la lettura ed approvazione
   del presente documento, dunque, rappresenta la rinuncia a qualsiasi tipo di rivalsa sul bene stesso;
f. Tutto il traffico sviluppato di qualsiasi natura (SMS, voce, internet, ecc…) verso qualsiasi
   direttrice/destinazione è integralmente sotto la responsabilità dell'assegnatario che, accettando
   la presente, si assume tutte le responsabilità derivanti dall'utilizzo dei servizi connessi.

Data: #Data_Assegnazione

Cordiali saluti`;

  console.log('✏️ Testo finale da processare:', customText);
  
  // Processa i tag prima di creare l'HTML
  const processedText = replaceAllTagsHTML(customText, data);
  console.log('🔄 Testo dopo sostituzione tag:', processedText);

  const htmlContent = createHTMLTemplate(processedText);
  
  // Apri in nuova finestra per stampa
  console.log('📄 HTML Content finale:', htmlContent);
  
  const printWindow = window.open('', '_blank');
  if (printWindow) {
    printWindow.document.open();
    printWindow.document.write(htmlContent);
    printWindow.document.close();
    console.log('✅ Finestra PDF aperta con successo');
  } else {
    console.error('❌ Impossibile aprire la finestra PDF - popup bloccato?');
    // Fallback: scarica come file HTML
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Assegnazione_${data.nome.replace(/\s+/g, '_')}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    console.log('📥 Fallback: File HTML scaricato');
  }
};

// Funzione per generare PDF Restituzione HTML
export const generateReturnHTMLPDF = (data: FormData) => {
  const savedText = localStorage.getItem('pdfReturnText');
  
  // Debug: mostra cosa stiamo leggendo dal localStorage
  console.log('🔍 Debug HTMLPDFGenerator (Restituzione):');
  console.log('📄 Testo dal localStorage:', savedText);
  console.log('📊 Dati ricevuti:', data);
  
  const customText = savedText || `Con la presente Le confermiamo la restituzione dei seguenti beni:

Il dipendente dichiara di restituire i beni aziendali alle seguenti condizioni:

a. i beni sono restituiti entro la fine del rapporto di lavoro;
b. i beni sono restituiti in buone condizioni, salvo il normale deterioramento d'uso;
c. il dipendente dichiara di aver restituito tutti i beni aziendali assegnati;
d. la società prende atto della restituzione dei beni sopra indicati;
e. con la presente restituzione, si intende estinto ogni diritto o pretesa relativamente ai beni restituiti.`;

  console.log('✏️ Testo finale da processare:', customText);
  
  // Processa i tag prima di creare l'HTML
  const processedText = replaceAllTagsHTML(customText, data);
  console.log('🔄 Testo dopo sostituzione tag:', processedText);

  const htmlContent = createHTMLTemplate(processedText);
  
  // Apri in nuova finestra per stampa
  console.log('📄 HTML Content finale (Restituzione):', htmlContent);
  
  const printWindow = window.open('', '_blank');
  if (printWindow) {
    printWindow.document.open();
    printWindow.document.write(htmlContent);
    printWindow.document.close();
    console.log('✅ Finestra PDF Restituzione aperta con successo');
  } else {
    console.error('❌ Impossibile aprire la finestra PDF Restituzione - popup bloccato?');
    // Fallback: scarica come file HTML
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Restituzione_${data.nome.replace(/\s+/g, '_')}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    console.log('📥 Fallback: File HTML Restituzione scaricato');
  }
};
