import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { PDFBuilder } from "@/components/PDFBuilder";
import AdvancedPDFBuilder from "@/components/AdvancedPDFBuilder";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Trash2, Download, Upload, Eye } from "lucide-react";

const Settings = () => {
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [assignmentText, setAssignmentText] = useState(`Con la presente Le vengono assegnati i seguenti beni:

I beni le vengono consegnati alle seguenti condizioni:

a. l’uso si intende autorizzato per tutta la durata del rapporto di lavoro;
b. il bene sopra descritto deve servire esclusivamente per adempiere le mansioni lavorative assegnate
c. il dipendente si obbliga a conservare e a custodire il bene in oggetto con cura e massima
   diligenza, ed a non cedere neppure temporaneamente l’uso del bene sopra individuato a terzi, né a titolo gratuito, né a
   titolo oneroso, e di restituire lo stesso entro il termine di cui alla lett. a), nello stato attuale,
   salvo il normale deterioramento d’uso;
d. sono a carico della società gli oneri di riparazione e le spese derivanti dall’utilizzo del suddetto
   bene
e. Il bene assegnato è, e resterà, di esclusiva proprietà della società; la lettura ed approvazione
   del presente documento, dunque, rappresenta la rinuncia a qualsiasi tipo di rivalsa sul bene stesso;
f. Tutto il traffico sviluppato di qualsiasi natura (SMS, voce, internet, ecc…) verso qualsiasi
   direttrice/destinazione è integralmente sotto la responsabilità dell’assegnatario che, accettando
   la presente, si assume tutte le responsabilità derivanti dall’utilizzo dei servizi connessi.`);
  
  const [returnText, setReturnText] = useState(`Con la presente Le confermiamo la restituzione dei seguenti beni:

Il dipendente dichiara di restituire i beni aziendali alle seguenti condizioni:

a. i beni sono restituiti entro la fine del rapporto di lavoro;
b. i beni sono restituiti in buone condizioni, salvo il normale deterioramento d'uso;
c. il dipendente dichiara di aver restituito tutti i beni aziendali assegnati;
d. la società prende atto della restituzione dei beni sopra indicati;
e. con la presente restituzione, si intende estinto ogni diritto o pretesa relativamente ai beni restituiti.`);

  // Configurazioni PDF separate per assegnazione e restituzione
  const [assignmentPDFConfig, setAssignmentPDFConfig] = useState({
    title: 'Documento di Assegnazione Asset',
    fontFamily: 'helvetica',
    fontSize: 11,
    fontWeight: 'normal' as 'normal' | 'bold',
    textAlign: 'left' as 'left' | 'center' | 'right' | 'justify',
    lineHeight: 1.5,
    letterSpacing: 0,
    margins: {
      top: 20,
      bottom: 20,
      left: 20,
      right: 20
    }
  });

  const [returnPDFConfig, setReturnPDFConfig] = useState({
    title: 'Documento di Restituzione Asset',
    fontFamily: 'helvetica',
    fontSize: 11,
    fontWeight: 'normal' as 'normal' | 'bold',
    textAlign: 'left' as 'left' | 'center' | 'right' | 'justify',
    lineHeight: 1.5,
    letterSpacing: 0,
    margins: {
      top: 20,
      bottom: 20,
      left: 20,
      right: 20
    }
  });

  const [dbConfig, setDbConfig] = useState({
    dbType: 'local',
    backupPath: '',
    autoBackup: true,
    backupInterval: 'daily',
    connection: {
      host: 'localhost',
      port: '5432',
      username: '',
      password: '',
      database: '',
      connectionString: '',
      items: JSON.stringify([])
    },
    jsonBackup: {
      path: '',
      includeMedia: false,
      autoExport: true
    }
  });

  const navigate = useNavigate();

  const handleLogin = () => {
    if (password === "admin123") {
      setIsAuthenticated(true);
      toast.success("Accesso consentito");
    } else {
      toast.error("Password errata");
    }
  };

  const handleSave = () => {
    // Salva i testi in localStorage
    localStorage.setItem('pdfAssignmentText', assignmentText);
    localStorage.setItem('pdfReturnText', returnText);
    
    // Salva le configurazioni PDF separate
    localStorage.setItem('pdfAssignmentConfig', JSON.stringify(assignmentPDFConfig));
    localStorage.setItem('pdfReturnConfig', JSON.stringify(returnPDFConfig));
    
    // Salva la configurazione del database
    localStorage.setItem('dbConfig', JSON.stringify(dbConfig));
    
    toast.success("Configurazioni salvate con successo");
  };

  // Carica i testi e configurazioni salvati al mount
  useEffect(() => {
    const savedAssignmentText = localStorage.getItem('pdfAssignmentText');
    const savedReturnText = localStorage.getItem('pdfReturnText');
    const savedDbConfig = localStorage.getItem('dbConfig');
    const savedAssignmentConfig = localStorage.getItem('pdfAssignmentConfig');
    const savedReturnConfig = localStorage.getItem('pdfReturnConfig');
    
    if (savedAssignmentText) setAssignmentText(savedAssignmentText);
    if (savedReturnText) setReturnText(savedReturnText);
    
    if (savedAssignmentConfig) {
      try {
        setAssignmentPDFConfig(JSON.parse(savedAssignmentConfig));
      } catch (e) {
        console.error("Errore parsing configurazione PDF assegnazione", e);
      }
    }
    
    if (savedReturnConfig) {
      try {
        setReturnPDFConfig(JSON.parse(savedReturnConfig));
      } catch (e) {
        console.error("Errore parsing configurazione PDF restituzione", e);
      }
    }
    
    if (savedDbConfig) {
      try {
        setDbConfig(JSON.parse(savedDbConfig));
      } catch (e) {
        console.error("Errore parsing configurazione DB", e);
      }
    }

    // Creazione automatica del database
    const createDatabaseAutomatically = async () => {
      try {
        const response = await fetch("/api/create-db", { method: "POST" });
        if (response.ok) {
          toast.success("Database e tabelle creati automaticamente con successo");
        } else {
          toast.error("Errore durante la creazione automatica del database");
        }
      } catch (error) {
        console.error("Errore durante la creazione automatica del database:", error);
        toast.error("Errore imprevisto durante la creazione automatica del database");
      }
    };
    createDatabaseAutomatically();
  }, []);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Accedi alle Configurazioni</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Input
                type="password"
                placeholder="Inserisci password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <Button onClick={handleLogin} className="w-full bg-blue-600 hover:bg-blue-700">
                Accedi
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate("/")}
                className="w-full"
              >
                ← Indietro
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <main className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-center text-gray-800 dark:text-white">
            ⚙️ Configurazione Sistema
          </h1>
        </div>

        <div className="grid gap-8 md:grid-cols-1">

          {/* Editor HTML PDF Assegnazione */}
          <Card>
            <CardHeader>
              <CardTitle>🔧 Configuratore PDF Assegnazione</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              
              {/* Tag disponibili */}
              <div>
                <Label>Tag Database Disponibili</Label>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                  Clicca su un tag per inserirlo nel testo HTML. I tag verranno sostituiti automaticamente con i dati reali.
                </p>
                <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto p-3 border rounded-md bg-gray-50 dark:bg-gray-800">
                  {[
                    { key: '#Elenco_Beni', label: '📋 ELENCO COMPLETO BENI', color: 'bg-green-100 text-green-800' },
                    { key: '#Tabella_Beni', label: '📊 TABELLA BENI', color: 'bg-blue-100 text-blue-800' },
                    { key: '#Categoria', label: 'Categoria (primo bene)' },
                    { key: '#Modello', label: 'Modello (primo bene)' },
                    { key: '#Seriale', label: 'Seriale (primo bene)' },
                    { key: '#M/T', label: 'M/T (Stato)' },
                    { key: '#Descrizione', label: 'Descrizione' },
                    { key: '#IMEI 1', label: 'IMEI 1' },
                    { key: '#IMEI 2', label: 'IMEI 2' },
                    { key: '#Numero di Telefono', label: 'Numero di Telefono' },
                    { key: '#PIN', label: 'PIN' },
                    { key: '#PUK', label: 'PUK' },
                    { key: '#ICCID', label: 'ICCID' },
                    { key: '#NMU', label: 'NMU' },
                    { key: '#Operatore', label: 'Operatore' },
                    { key: '#Fornitore', label: 'Fornitore' },
                    { key: '#Numero_Fattura', label: 'Numero Fattura' },
                    { key: '#Nome_Dipendente', label: 'Nome Dipendente' },
                    { key: '#Nome', label: 'Nome' },
                    { key: '#Cognome', label: 'Cognome' },
                    { key: '#C/F', label: 'Codice Fiscale' },
                    { key: '#Sede', label: 'Sede' },
                    { key: '#Area', label: 'Area' },
                    { key: '#Data_Assegnazione', label: 'Data Assegnazione' },
                    { key: '#Numero_Richiesta', label: 'Numero Richiesta' }
                  ].map((tag) => (
                    <Badge
                      key={tag.key}
                      variant="outline"
                      className="cursor-pointer hover:bg-blue-100 dark:hover:bg-blue-900"
                      onClick={() => {
                        const textarea = document.getElementById('assignment-content') as HTMLTextAreaElement;
                        if (textarea) {
                          const start = textarea.selectionStart;
                          const end = textarea.selectionEnd;
                          const newContent = assignmentText.substring(0, start) + tag.key + assignmentText.substring(end);
                          setAssignmentText(newContent);
                          setTimeout(() => {
                            textarea.focus();
                            textarea.setSelectionRange(start + tag.key.length, start + tag.key.length);
                          }, 0);
                        }
                      }}
                    >
                      {tag.label}
                    </Badge>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Editor contenuto HTML */}
              <div>
                <Label htmlFor="assignment-content">Contenuto Documento (HTML + Tag)</Label>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                  Puoi usare HTML completo: `&lt;h2&gt;`, `&lt;p&gt;`, `&lt;strong&gt;`, `&lt;em&gt;`, `&lt;table&gt;`, CSS inline, ecc.
                </p>
                <Textarea
                  id="assignment-content"
                  value={assignmentText}
                  onChange={(e) => setAssignmentText(e.target.value)}
                  className="min-h-[400px] font-mono text-sm"
                  placeholder={`Esempio:
<h2>Assegnazione Beni per #Nome_Dipendente</h2>
<p>Gentile <strong>#Nome</strong> <em>#Cognome</em>,</p>
<p>Le viene assegnato:</p>
<ul>
  <li>Categoria: <strong style="color: blue;">#Categoria</strong></li>
  <li>Modello: <code>#Modello</code></li>
  <li>Seriale: <span style="background: yellow;">#Seriale</span></li>
</ul>
<p>C.F.: <strong>#C/F</strong></p>`}
                />
              </div>

              {/* Azioni */}
              <div className="flex justify-end space-x-4 pt-4">
                <Button 
                  variant="outline" 
                  onClick={() => {
                    const templateName = prompt('Nome del template:');
                    if (templateName) {
                      const savedTemplates = JSON.parse(localStorage.getItem('assignmentPDFTemplates') || '{}');
                      savedTemplates[templateName] = { 
                        text: assignmentText,
                        config: assignmentPDFConfig,
                        timestamp: new Date().toISOString()
                      };
                      localStorage.setItem('assignmentPDFTemplates', JSON.stringify(savedTemplates));
                      toast.success(`Template "${templateName}" salvato con successo`);
                    }
                  }}
                >
                  💾 Salva Template
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    const savedTemplates = JSON.parse(localStorage.getItem('assignmentPDFTemplates') || '{}');
                    const templateNames = Object.keys(savedTemplates);
                    if (templateNames.length === 0) {
                      toast.error("Nessun template salvato trovato");
                      return;
                    }
                    const templateName = prompt(`Carica template (${templateNames.length} disponibili):\n${templateNames.join('\n')}\n\nInserisci nome template:`);
                    if (templateName && savedTemplates[templateName]) {
                      setAssignmentText(savedTemplates[templateName].text);
                      if (savedTemplates[templateName].config) {
                        setAssignmentPDFConfig(savedTemplates[templateName].config);
                      }
                      toast.success(`Template "${templateName}" caricato con successo`);
                    } else if (templateName) {
                      toast.error(`Template "${templateName}" non trovato`);
                    }
                  }}
                >
                  📂 Carica Template
                </Button>
                <Button 
                  onClick={() => {
                    // Genera PDF di esempio con dati fittizi usando HTML
                    import('@/components/HTMLPDFGenerator').then(({ generateAssignmentHTMLPDF }) => {
                      const exampleData = {
                        beni: [{
                          categoria: 'Smartphone',
                          modello: 'iPhone 14 Pro',
                          seriale: 'ABC123456789',
                          numeroTelefono: '+39 123 456 7890',
                          imei: '123456789012345',
                          imei1: '123456789012345',
                          imei2: '987654321098765',
                          descrizione: 'Smartphone aziendale per uso lavorativo',
                          note: 'Ottimo stato',
                          operatore: 'TIM',
                          pin: '1234',
                          puk: '12345678',
                          iccid: '89390123456789012345',
                          nmu: 'NMU001',
                          fornitore: 'Apple Store',
                          numeroFattura: 'FAT-2024-001',
                          mt: 'Nuovo'
                        }, {
                          categoria: 'Laptop',
                          modello: 'MacBook Pro 14"',
                          seriale: 'MBP987654321',
                          descrizione: 'Laptop aziendale per lavoro',
                          note: 'Perfetto stato',
                          fornitore: 'Apple Store',
                          numeroFattura: 'FAT-2024-002',
                          mt: 'Nuovo'
                        }, {
                          categoria: 'SIM',
                          modello: 'SIM Business',
                          seriale: 'SIM555666777',
                          numeroTelefono: '+39 987 654 3210',
                          operatore: 'Vodafone',
                          pin: '5678',
                          puk: '87654321',
                          iccid: '89390987654321098765',
                          nmu: 'NMU002',
                          note: 'SIM aziendale',
                          mt: 'Attiva'
                        }],
                        nome: 'Mario Rossi',
                        codiceFiscale: 'RSSMRA85M01H501Z',
                        data: new Date(),
                        numeroRichiesta: 'REQ-2024-001',
                        sede: 'Milano - Via Roma 123',
                        area: 'Ufficio IT'
                      };
                      
                      // Salva temporaneamente il contenuto
                      localStorage.setItem('pdfAssignmentText', assignmentText);
                      
                      generateAssignmentHTMLPDF(exampleData);
                      toast.success("PDF HTML di esempio aperto in nuova finestra");
                    });
                  }}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  📄 Genera PDF Esempio
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Editor HTML PDF Restituzione */}
          <Card>
            <CardHeader>
              <CardTitle>🔧 Configuratore PDF Restituzione</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              
              {/* Tag disponibili */}
              <div>
                <Label>Tag Database Disponibili</Label>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                  Clicca su un tag per inserirlo nel testo HTML. I tag verranno sostituiti automaticamente con i dati reali.
                </p>
                <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto p-3 border rounded-md bg-gray-50 dark:bg-gray-800">
                  {[
                    { key: '#Elenco_Beni', label: '📋 ELENCO COMPLETO BENI', color: 'bg-green-100 text-green-800' },
                    { key: '#Tabella_Beni', label: '📊 TABELLA BENI', color: 'bg-blue-100 text-blue-800' },
                    { key: '#Categoria', label: 'Categoria (primo bene)' },
                    { key: '#Modello', label: 'Modello (primo bene)' },
                    { key: '#Seriale', label: 'Seriale (primo bene)' },
                    { key: '#M/T', label: 'M/T (Stato)' },
                    { key: '#Descrizione', label: 'Descrizione' },
                    { key: '#IMEI 1', label: 'IMEI 1' },
                    { key: '#IMEI 2', label: 'IMEI 2' },
                    { key: '#Numero di Telefono', label: 'Numero di Telefono' },
                    { key: '#PIN', label: 'PIN' },
                    { key: '#PUK', label: 'PUK' },
                    { key: '#ICCID', label: 'ICCID' },
                    { key: '#NMU', label: 'NMU' },
                    { key: '#Operatore', label: 'Operatore' },
                    { key: '#Fornitore', label: 'Fornitore' },
                    { key: '#Numero_Fattura', label: 'Numero Fattura' },
                    { key: '#Nome_Dipendente', label: 'Nome Dipendente' },
                    { key: '#Nome', label: 'Nome' },
                    { key: '#Cognome', label: 'Cognome' },
                    { key: '#C/F', label: 'Codice Fiscale' },
                    { key: '#Sede', label: 'Sede' },
                    { key: '#Area', label: 'Area' },
                    { key: '#Data_Assegnazione', label: 'Data Assegnazione' },
                    { key: '#Numero_Richiesta', label: 'Numero Richiesta' }
                  ].map((tag) => (
                    <Badge
                      key={tag.key}
                      variant="outline"
                      className="cursor-pointer hover:bg-green-100 dark:hover:bg-green-900"
                      onClick={() => {
                        const textarea = document.getElementById('return-content') as HTMLTextAreaElement;
                        if (textarea) {
                          const start = textarea.selectionStart;
                          const end = textarea.selectionEnd;
                          const newContent = returnText.substring(0, start) + tag.key + returnText.substring(end);
                          setReturnText(newContent);
                          setTimeout(() => {
                            textarea.focus();
                            textarea.setSelectionRange(start + tag.key.length, start + tag.key.length);
                          }, 0);
                        }
                      }}
                    >
                      {tag.label}
                    </Badge>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Editor contenuto HTML */}
              <div>
                <Label htmlFor="return-content">Contenuto Documento (HTML + Tag)</Label>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                  Puoi usare HTML completo: `&lt;h2&gt;`, `&lt;p&gt;`, `&lt;strong&gt;`, `&lt;em&gt;`, `&lt;table&gt;`, CSS inline, ecc.
                </p>
                <Textarea
                  id="return-content"
                  value={returnText}
                  onChange={(e) => setReturnText(e.target.value)}
                  className="min-h-[400px] font-mono text-sm"
                  placeholder={`Esempio:
<h2>Restituzione Beni da #Nome_Dipendente</h2>
<p>Il dipendente <strong>#Nome</strong> <em>#Cognome</em>,</p>
<p>Ha restituito:</p>
<table border="1" style="width: 100%; border-collapse: collapse;">
  <tr style="background: #f5f5f5;">
    <th style="padding: 8px;">Campo</th>
    <th style="padding: 8px;">Valore</th>
  </tr>
  <tr>
    <td style="padding: 8px;">Categoria</td>
    <td style="padding: 8px;"><strong>#Categoria</strong></td>
  </tr>
  <tr>
    <td style="padding: 8px;">Seriale</td>
    <td style="padding: 8px;"><code>#Seriale</code></td>
  </tr>
</table>`}
                />
              </div>

              {/* Azioni */}
              <div className="flex justify-end space-x-4 pt-4">
                <Button 
                  variant="outline" 
                  onClick={() => {
                    const templateName = prompt('Nome del template:');
                    if (templateName) {
                      const savedTemplates = JSON.parse(localStorage.getItem('returnPDFTemplates') || '{}');
                      savedTemplates[templateName] = { 
                        text: returnText,
                        config: returnPDFConfig,
                        timestamp: new Date().toISOString()
                      };
                      localStorage.setItem('returnPDFTemplates', JSON.stringify(savedTemplates));
                      toast.success(`Template "${templateName}" salvato con successo`);
                    }
                  }}
                >
                  💾 Salva Template
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    const savedTemplates = JSON.parse(localStorage.getItem('returnPDFTemplates') || '{}');
                    const templateNames = Object.keys(savedTemplates);
                    if (templateNames.length === 0) {
                      toast.error("Nessun template salvato trovato");
                      return;
                    }
                    const templateName = prompt(`Carica template (${templateNames.length} disponibili):\n${templateNames.join('\n')}\n\nInserisci nome template:`);
                    if (templateName && savedTemplates[templateName]) {
                      setReturnText(savedTemplates[templateName].text);
                      if (savedTemplates[templateName].config) {
                        setReturnPDFConfig(savedTemplates[templateName].config);
                      }
                      toast.success(`Template "${templateName}" caricato con successo`);
                    } else if (templateName) {
                      toast.error(`Template "${templateName}" non trovato`);
                    }
                  }}
                >
                  📂 Carica Template
                </Button>
                <Button 
                  onClick={() => {
                    // Genera PDF di esempio con dati fittizi usando HTML
                    import('@/components/HTMLPDFGenerator').then(({ generateReturnHTMLPDF }) => {
                      const exampleData = {
                        beni: [{
                          categoria: 'Smartphone',
                          modello: 'iPhone 14 Pro',
                          seriale: 'ABC123456789',
                          numeroTelefono: '+39 123 456 7890',
                          imei: '123456789012345',
                          imei1: '123456789012345',
                          imei2: '987654321098765',
                          descrizione: 'Smartphone aziendale restituito',
                          note: 'Buone condizioni',
                          operatore: 'TIM',
                          pin: '1234',
                          puk: '12345678',
                          iccid: '89390123456789012345',
                          nmu: 'NMU001',
                          fornitore: 'Apple Store',
                          numeroFattura: 'FAT-2024-001',
                          mt: 'Restituito'
                        }],
                        nome: 'Mario Rossi',
                        codiceFiscale: 'RSSMRA85M01H501Z',
                        data: new Date(),
                        numeroRichiesta: 'RET-2024-001',
                        sede: 'Milano - Via Roma 123',
                        area: 'Ufficio IT'
                      };
                      
                      // Salva temporaneamente il contenuto
                      localStorage.setItem('pdfReturnText', returnText);
                      
                      generateReturnHTMLPDF(exampleData);
                      toast.success("PDF HTML di esempio aperto in nuova finestra");
                    });
                  }}
                  className="bg-green-600 hover:bg-green-700"
                >
                  📄 Genera PDF Esempio
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* PDF Builder Avanzato */}
          <AdvancedPDFBuilder />

          {/* Gestione Template Salvati */}
          <Card>
            <CardHeader>
              <CardTitle>📋 Gestione Template Salvati</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              
              {/* Template Assegnazione */}
              <div>
                <Label className="text-lg font-semibold">Template Assegnazione</Label>
                <div className="mt-3">
                  {(() => {
                    const savedTemplates = JSON.parse(localStorage.getItem('assignmentPDFTemplates') || '{}');
                    const templateNames = Object.keys(savedTemplates);
                    
                    if (templateNames.length === 0) {
                      return (
                        <p className="text-sm text-gray-500 italic p-4 border rounded-md bg-gray-50 dark:bg-gray-800">
                          Nessun template di assegnazione salvato
                        </p>
                      );
                    }
                    
                    return (
                      <div className="grid gap-3">
                        {templateNames.map((templateName) => {
                          const template = savedTemplates[templateName];
                          const createdDate = template.timestamp ? new Date(template.timestamp).toLocaleDateString('it-IT') : 'Data sconosciuta';
                          
                          return (
                            <div key={templateName} className="flex items-center justify-between p-4 border rounded-md bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700">
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <h3 className="font-semibold text-blue-600 dark:text-blue-400">{templateName}</h3>
                                  <Badge variant="outline" className="text-xs">Assegnazione</Badge>
                                </div>
                                <p className="text-sm text-gray-500 mt-1">Creato: {createdDate}</p>
                                <p className="text-xs text-gray-400 mt-1 truncate">
                                  {template.text ? `${template.text.substring(0, 100)}...` : 'Contenuto non disponibile'}
                                </p>
                              </div>
                              <div className="flex gap-2 ml-4">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => {
                                    setAssignmentText(template.text);
                                    if (template.config) {
                                      setAssignmentPDFConfig(template.config);
                                    }
                                    toast.success(`Template "${templateName}" caricato`);
                                  }}
                                >
                                  <Upload className="h-4 w-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => {
                                    const modal = document.createElement('div');
                                    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
                                    modal.innerHTML = `
                                      <div class="bg-white dark:bg-gray-800 p-6 rounded-lg max-w-4xl max-h-[80vh] overflow-auto">
                                        <div class="flex justify-between items-center mb-4">
                                          <h3 class="text-lg font-semibold">Anteprima: ${templateName}</h3>
                                          <button onclick="this.closest('.fixed').remove()" class="text-gray-500 hover:text-gray-700">✕</button>
                                        </div>
                                        <div class="border p-4 bg-gray-50 dark:bg-gray-900 rounded">
                                          <pre class="whitespace-pre-wrap text-sm">${template.text || 'Contenuto non disponibile'}</pre>
                                        </div>
                                      </div>
                                    `;
                                    document.body.appendChild(modal);
                                  }}
                                >
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => {
                                    const data = {
                                      name: templateName,
                                      type: 'assignment',
                                      content: template.text,
                                      config: template.config,
                                      timestamp: template.timestamp
                                    };
                                    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
                                    const url = URL.createObjectURL(blob);
                                    const a = document.createElement('a');
                                    a.href = url;
                                    a.download = `template_${templateName.replace(/\s+/g, '_')}.json`;
                                    a.click();
                                    URL.revokeObjectURL(url);
                                    toast.success(`Template "${templateName}" esportato`);
                                  }}
                                >
                                  <Download className="h-4 w-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="destructive"
                                  onClick={() => {
                                    if (confirm(`Sei sicuro di voler eliminare il template "${templateName}"?`)) {
                                      const templates = JSON.parse(localStorage.getItem('assignmentPDFTemplates') || '{}');
                                      delete templates[templateName];
                                      localStorage.setItem('assignmentPDFTemplates', JSON.stringify(templates));
                                      toast.success(`Template "${templateName}" eliminato`);
                                      // Force re-render
                                      window.location.reload();
                                    }
                                  }}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })()}
                </div>
              </div>

              <Separator />

              {/* Template Restituzione */}
              <div>
                <Label className="text-lg font-semibold">Template Restituzione</Label>
                <div className="mt-3">
                  {(() => {
                    const savedTemplates = JSON.parse(localStorage.getItem('returnPDFTemplates') || '{}');
                    const templateNames = Object.keys(savedTemplates);
                    
                    if (templateNames.length === 0) {
                      return (
                        <p className="text-sm text-gray-500 italic p-4 border rounded-md bg-gray-50 dark:bg-gray-800">
                          Nessun template di restituzione salvato
                        </p>
                      );
                    }
                    
                    return (
                      <div className="grid gap-3">
                        {templateNames.map((templateName) => {
                          const template = savedTemplates[templateName];
                          const createdDate = template.timestamp ? new Date(template.timestamp).toLocaleDateString('it-IT') : 'Data sconosciuta';
                          
                          return (
                            <div key={templateName} className="flex items-center justify-between p-4 border rounded-md bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700">
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <h3 className="font-semibold text-green-600 dark:text-green-400">{templateName}</h3>
                                  <Badge variant="outline" className="text-xs">Restituzione</Badge>
                                </div>
                                <p className="text-sm text-gray-500 mt-1">Creato: {createdDate}</p>
                                <p className="text-xs text-gray-400 mt-1 truncate">
                                  {template.text ? `${template.text.substring(0, 100)}...` : 'Contenuto non disponibile'}
                                </p>
                              </div>
                              <div className="flex gap-2 ml-4">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => {
                                    setReturnText(template.text);
                                    if (template.config) {
                                      setReturnPDFConfig(template.config);
                                    }
                                    toast.success(`Template "${templateName}" caricato`);
                                  }}
                                >
                                  <Upload className="h-4 w-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => {
                                    const modal = document.createElement('div');
                                    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
                                    modal.innerHTML = `
                                      <div class="bg-white dark:bg-gray-800 p-6 rounded-lg max-w-4xl max-h-[80vh] overflow-auto">
                                        <div class="flex justify-between items-center mb-4">
                                          <h3 class="text-lg font-semibold">Anteprima: ${templateName}</h3>
                                          <button onclick="this.closest('.fixed').remove()" class="text-gray-500 hover:text-gray-700">✕</button>
                                        </div>
                                        <div class="border p-4 bg-gray-50 dark:bg-gray-900 rounded">
                                          <pre class="whitespace-pre-wrap text-sm">${template.text || 'Contenuto non disponibile'}</pre>
                                        </div>
                                      </div>
                                    `;
                                    document.body.appendChild(modal);
                                  }}
                                >
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => {
                                    const data = {
                                      name: templateName,
                                      type: 'return',
                                      content: template.text,
                                      config: template.config,
                                      timestamp: template.timestamp
                                    };
                                    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
                                    const url = URL.createObjectURL(blob);
                                    const a = document.createElement('a');
                                    a.href = url;
                                    a.download = `template_${templateName.replace(/\s+/g, '_')}.json`;
                                    a.click();
                                    URL.revokeObjectURL(url);
                                    toast.success(`Template "${templateName}" esportato`);
                                  }}
                                >
                                  <Download className="h-4 w-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="destructive"
                                  onClick={() => {
                                    if (confirm(`Sei sicuro di voler eliminare il template "${templateName}"?`)) {
                                      const templates = JSON.parse(localStorage.getItem('returnPDFTemplates') || '{}');
                                      delete templates[templateName];
                                      localStorage.setItem('returnPDFTemplates', JSON.stringify(templates));
                                      toast.success(`Template "${templateName}" eliminato`);
                                      // Force re-render
                                      window.location.reload();
                                    }
                                  }}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })()}
                </div>
              </div>

              <Separator />

              {/* Azioni Globali Template */}
              <div>
                <Label className="text-lg font-semibold">Azioni Globali</Label>
                <div className="flex gap-4 mt-3">
                  <Button
                    variant="outline"
                    onClick={() => {
                      const input = document.createElement('input');
                      input.type = 'file';
                      input.accept = '.json';
                      input.onchange = (e: any) => {
                        const file = e.target.files[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onload = (e) => {
                            try {
                              const content = e.target?.result as string;
                              const templateData = JSON.parse(content);
                              
                              if (templateData.type === 'assignment') {
                                const templates = JSON.parse(localStorage.getItem('assignmentPDFTemplates') || '{}');
                                templates[templateData.name] = {
                                  text: templateData.content,
                                  config: templateData.config,
                                  timestamp: templateData.timestamp || new Date().toISOString()
                                };
                                localStorage.setItem('assignmentPDFTemplates', JSON.stringify(templates));
                              } else if (templateData.type === 'return') {
                                const templates = JSON.parse(localStorage.getItem('returnPDFTemplates') || '{}');
                                templates[templateData.name] = {
                                  text: templateData.content,
                                  config: templateData.config,
                                  timestamp: templateData.timestamp || new Date().toISOString()
                                };
                                localStorage.setItem('returnPDFTemplates', JSON.stringify(templates));
                              }
                              
                              toast.success(`Template "${templateData.name}" importato con successo`);
                              window.location.reload();
                            } catch (error) {
                              toast.error("Errore nell'importazione del template");
                            }
                          };
                          reader.readAsText(file);
                        }
                      };
                      input.click();
                    }}
                  >
                    📤 Importa Template
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      const assignmentTemplates = JSON.parse(localStorage.getItem('assignmentPDFTemplates') || '{}');
                      const returnTemplates = JSON.parse(localStorage.getItem('returnPDFTemplates') || '{}');
                      
                      const allTemplates = {
                        assignment: assignmentTemplates,
                        return: returnTemplates,
                        exportDate: new Date().toISOString()
                      };
                      
                      const blob = new Blob([JSON.stringify(allTemplates, null, 2)], { type: 'application/json' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `tutti_template_${new Date().toISOString().split('T')[0]}.json`;
                      a.click();
                      URL.revokeObjectURL(url);
                      toast.success("Tutti i template esportati con successo");
                    }}
                  >
                    💾 Esporta Tutti i Template
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={() => {
                      if (confirm("Sei sicuro di voler eliminare TUTTI i template? Questa azione non può essere annullata.")) {
                        localStorage.removeItem('assignmentPDFTemplates');
                        localStorage.removeItem('returnPDFTemplates');
                        toast.success("Tutti i template sono stati eliminati");
                        window.location.reload();
                      }
                    }}
                  >
                    🗑️ Elimina Tutti i Template
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Configurazione Database */}
          <Card>
            <CardHeader>
              <CardTitle>🗄️ Configurazione Database</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label>Fonte Dati</Label>
                <select
                  className="w-full p-2 border rounded-md bg-white dark:bg-gray-700 text-sm h-10 mt-1"
                  value={dbConfig.dbType}
                  onChange={(e) => setDbConfig({...dbConfig, dbType: e.target.value})}
                >
                  <option value="local">Locale (Browser)</option>
                  <option value="mysql">MySQL</option>
                  <option value="postgres">PostgreSQL</option>
                  <option value="sqlserver">SQL Server</option>
                  <option value="json">JSON File</option>
                </select>
                <p className="text-xs text-gray-500 mt-1">Scegli la fonte dati per il sistema</p>
              </div>
              <div>
                <Label>Lista Item DB</Label>
                <Textarea
                  placeholder="ID e dettagli degli item del database"
                  value={dbConfig.connection.items}
                  readOnly
                  className="mt-1 font-mono text-sm"
                  rows={5}
                />
              </div>

              {dbConfig.dbType !== 'local' && dbConfig.dbType !== 'json' && (
                <div className="space-y-4">
                  <div>
                    <Label>Host</Label>
                    <Input
                      type="text"
                      placeholder="localhost"
                      value={dbConfig.connection.host}
                      onChange={(e) => setDbConfig({
                        ...dbConfig,
                        connection: {...dbConfig.connection, host: e.target.value}
                      })}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label>Porta</Label>
                    <Input
                      type="text"
                      placeholder={dbConfig.dbType === 'postgres' ? "5432" : "3306"}
                      value={dbConfig.connection.port}
                      onChange={(e) => setDbConfig({
                        ...dbConfig,
                        connection: {...dbConfig.connection, port: e.target.value}
                      })}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label>Nome Database</Label>
                    <Input
                      type="text"
                      placeholder="nome_database"
                      value={dbConfig.connection.database}
                      onChange={(e) => setDbConfig({
                        ...dbConfig,
                        connection: {...dbConfig.connection, database: e.target.value}
                      })}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label>Username</Label>
                    <Input
                      type="text"
                      placeholder="username"
                      value={dbConfig.connection.username}
                      onChange={(e) => setDbConfig({
                        ...dbConfig,
                        connection: {...dbConfig.connection, username: e.target.value}
                      })}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label>Password</Label>
                    <Input
                      type="password"
                      placeholder="password"
                      value={dbConfig.connection.password}
                      onChange={(e) => setDbConfig({
                        ...dbConfig,
                        connection: {...dbConfig.connection, password: e.target.value}
                      })}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label>Stringa di Connessione (opzionale)</Label>
                    <Textarea
                      placeholder={`mysql://user:password@localhost:3306/database\noppure\npostgresql://user:password@localhost:5432/database`}
                      value={dbConfig.connection.connectionString}
                      onChange={(e) => setDbConfig({
                        ...dbConfig,
                        connection: {...dbConfig.connection, connectionString: e.target.value}
                      })}
                      className="mt-1 font-mono text-sm"
                      rows={3}
                    />
                  </div>
                </div>
              )}

              {dbConfig.dbType === 'json' && (
                <div className="space-y-4">
                  <div>
                    <Label>Percorso File JSON</Label>
                    <Input
                      type="text"
                      placeholder="/backup/dati.json"
                      value={dbConfig.jsonBackup.path}
                      onChange={(e) => setDbConfig({
                        ...dbConfig,
                        jsonBackup: {...dbConfig.jsonBackup, path: e.target.value}
                      })}
                      className="mt-1"
                    />
                  </div>
                  <div className="flex items-center gap-4">
                    <Label>Backup Automatico</Label>
                    <input
                      type="checkbox"
                      checked={dbConfig.jsonBackup.autoExport}
                      onChange={(e) => setDbConfig({
                        ...dbConfig,
                        jsonBackup: {...dbConfig.jsonBackup, autoExport: e.target.checked}
                      })}
                      className="h-5 w-5 rounded"
                    />
                    <span className="text-sm text-gray-600 dark:text-gray-300">
                      {dbConfig.jsonBackup.autoExport ? 'Attivato' : 'Disattivato'}
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Label>Includi Media</Label>
                    <input
                      type="checkbox"
                      checked={dbConfig.jsonBackup.includeMedia}
                      onChange={(e) => setDbConfig({
                        ...dbConfig,
                        jsonBackup: {...dbConfig.jsonBackup, includeMedia: e.target.checked}
                      })}
                      className="h-5 w-5 rounded"
                    />
                    <span className="text-sm text-gray-600 dark:text-gray-300">
                      Includi allegati e file
                    </span>
                  </div>
                </div>
              )}

              <div className="flex gap-4 pt-4">
                <Button
                  variant="outline"
                  onClick={() => {
                    // Test connessione
                    if (dbConfig.dbType === 'local') {
                      toast.success("Connessione locale attiva");
                    } else if (dbConfig.dbType === 'json') {
                      toast.success("Modalità file JSON abilitata");
                    } else {
                      if (!dbConfig.connection.host || !dbConfig.connection.username || !dbConfig.connection.password) {
                        toast.error("Completa tutti i campi di connessione");
                        return;
                      }
                      try {
                        const testConnection = async () => {
                          const response = await fetch("http://localhost:8081/", { method: "GET" });
                          if (response.ok) {
                            toast.success("Connessione al database riuscita");
                          } else {
                            toast.error("Errore nella connessione al database");
                          }
                        };
                        testConnection();
                      } catch (error) {
                        console.error("Errore durante il test di connessione:", error);
                        toast.error("Errore imprevisto durante il test di connessione");
                      }
                    }
                  }}
                >
                  🧪 Test Connessione
                </Button>
                <Button
                  variant="outline"
                  onClick={async () => {
                    try {
                      const response = await fetch("/api/create-db", { method: "POST" });
                      if (response.ok) {
                        toast.success("Database e tabelle creati con successo");
                      } else {
                        toast.error("Errore durante la creazione del database");
                      }
                    } catch (error) {
                      console.error("Errore durante la creazione del database:", error);
                      toast.error("Errore imprevisto durante la creazione del database");
                    }
                  }}
                >
                  🗄️ Crea DB
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    // Simulazione esportazione dati
                    const data = localStorage.getItem('riccaItDataList');
                    if (data) {
                      const blob = new Blob([data], { type: 'application/json' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `backup_${new Date().toISOString().split('T')[0]}.json`;
                      a.click();
                      URL.revokeObjectURL(url);
                      toast.success("Backup esportato con successo");
                    } else {
                      toast.error("Nessun dato da esportare");
                    }
                  }}
                >
                  � Esporta Dati
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    // Simulazione importazione dati
                    const input = document.createElement('input');
                    input.type = 'file';
                    input.accept = '.json,.csv';
                    input.onchange = (e: any) => {
                      const file = e.target.files[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onload = (e) => {
                          try {
                            const content = e.target?.result as string;
                            const parsed = JSON.parse(content);
                            if (Array.isArray(parsed)) {
                              localStorage.setItem('riccaItDataList', content);
                              toast.success("Dati importati con successo");
                            } else {
                              throw new Error("Formato dati non valido");
                            }
                          } catch (error) {
                            toast.error("Errore nell'importazione dei dati");
                          }
                        };
                        reader.readAsText(file);
                      }
                    };
                    input.click();
                  }}
                >
                  📤 Importa Dati
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end space-x-4 pt-4">
            <Button
              variant="outline"
              onClick={() => navigate("/")}
              className="bg-blue-500 hover:bg-blue-600 text-white"
            >
              ← Annulla
            </Button>
              <Button
                variant="outline"
                onClick={() => {
                  const pdfBuilder = new PDFBuilder();
                  pdfBuilder.setTitle("Documento di Assegnazione");
                  pdfBuilder.setHeader("Header Personalizzato");
                  pdfBuilder.addContent([
                    { type: "text", data: assignmentText },
                  ]);
                  pdfBuilder.setFooter("Footer Personalizzato");
                  pdfBuilder.save("Assegnazione.pdf");
                  toast.success("PDF di assegnazione generato con successo");
                }}
                className="bg-blue-500 hover:bg-blue-600 text-white"
              >
                📄 Genera PDF Assegnazione
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  const pdfBuilder = new PDFBuilder();
                  pdfBuilder.setTitle("Documento di Restituzione");
                  pdfBuilder.setHeader("Header Personalizzato");
                  pdfBuilder.addContent([
                    { type: "text", data: returnText },
                  ]);
                  pdfBuilder.setFooter("Footer Personalizzato");
                  pdfBuilder.save("Restituzione.pdf");
                  toast.success("PDF di restituzione generato con successo");
                }}
                className="bg-blue-500 hover:bg-blue-600 text-white"
              >
                📄 Genera PDF Restituzione
              </Button>
              <Button
                variant="outline"
                onClick={handleSave}
                className="bg-green-500 hover:bg-green-600 text-white"
              >
                Salva Configurazioni
              </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Settings;
