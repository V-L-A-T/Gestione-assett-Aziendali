import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { jsPDF } from 'jspdf';

interface PDFConfig {
  title: string;
  content: string;
  fontFamily: string;
  fontSize: number;
  textAlign: 'left' | 'center' | 'right' | 'justify';
  lineHeight: number;
  margins: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
}

interface DatabaseTag {
  key: string;
  label: string;
  description: string;
}

const AdvancedPDFBuilder: React.FC = () => {
  const [config, setConfig] = useState<PDFConfig>({
    title: 'Documento di Assegnazione Asset',
    content: `Con la presente Le vengono assegnati i seguenti beni:

#1 - Categoria: #Categoria, Modello: #Modello, Seriale: #Seriale
IMEI 1: #IMEI1, IMEI 2: #IMEI2
Numero di Telefono: #Numero_Telefono, PIN: #PIN, PUK: #PUK
ICCID: #ICCID, NMU: #NMU
Descrizione: #Descrizione

#2 (inserire ulteriori beni se presenti)

I beni Le vengono consegnati alle seguenti condizioni:
a. l'uso si intende autorizzato per tutta la durata del rapporto di lavoro;
b. il bene sopra descritto deve servire esclusivamente per adempiere le mansioni lavorative assegnate;
c. il dipendente si obbliga a conservare e custodire il bene in oggetto con cura e massima diligenza.`,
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
  });

  const [previewText, setPreviewText] = useState('');
  const [savedTemplates, setSavedTemplates] = useState<{[key: string]: PDFConfig}>({});

  // Tag del database disponibili
  const databaseTags: DatabaseTag[] = [
    { key: '#Categoria', label: 'Categoria', description: 'Categoria del bene' },
    { key: '#Modello', label: 'Modello', description: 'Modello del dispositivo' },
    { key: '#Seriale', label: 'Seriale', description: 'Numero seriale' },
    { key: '#Stato', label: 'M/T (Stato)', description: 'Stato del bene (nuovo/vecchio)' },
    { key: '#Descrizione', label: 'Descrizione', description: 'Descrizione del bene' },
    { key: '#IMEI1', label: 'IMEI 1', description: 'Primo codice IMEI' },
    { key: '#IMEI2', label: 'IMEI 2', description: 'Secondo codice IMEI' },
    { key: '#Numero_Telefono', label: 'Numero di Telefono', description: 'Numero di telefono associato' },
    { key: '#PIN', label: 'PIN', description: 'Codice PIN' },
    { key: '#PUK', label: 'PUK', description: 'Codice PUK' },
    { key: '#ICCID', label: 'ICCID', description: 'Codice ICCID della SIM' },
    { key: '#NMU', label: 'NMU', description: 'Numero di identificazione NMU' },
    { key: '#Operatore', label: 'Operatore', description: 'Operatore telefonico' },
    { key: '#Fornitore', label: 'Fornitore', description: 'Fornitore del bene' },
    { key: '#Numero_Fattura', label: 'Numero Fattura', description: 'Numero della fattura' },
    { key: '#Nome_Dipendente', label: 'Nome Dipendente', description: 'Nome del dipendente assegnatario' },
    { key: '#Sede', label: 'Sede', description: 'Sede di lavoro' },
    { key: '#Area', label: 'Area', description: 'Area di competenza' },
    { key: '#Data_Assegnazione', label: 'Data Assegnazione', description: 'Data di assegnazione' },
    { key: '#Numero_Richiesta', label: 'Numero Richiesta', description: 'Numero della richiesta' }
  ];

  // Carica i template salvati al mount
  useEffect(() => {
    const saved = localStorage.getItem('pdfBuilderTemplates');
    if (saved) {
      try {
        setSavedTemplates(JSON.parse(saved));
      } catch (e) {
        console.error('Errore nel caricamento dei template:', e);
      }
    }

    // Carica configurazione salvata
    const savedConfig = localStorage.getItem('pdfBuilderConfig');
    if (savedConfig) {
      try {
        setConfig(JSON.parse(savedConfig));
      } catch (e) {
        console.error('Errore nel caricamento della configurazione:', e);
      }
    }
  }, []);

  // Aggiorna il preview quando cambia il contenuto
  useEffect(() => {
    let preview = config.content;
    
    // Sostituisce i tag con valori di esempio per il preview
    databaseTags.forEach(tag => {
      const exampleValue = getExampleValue(tag.key);
      preview = preview.replace(new RegExp(tag.key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), exampleValue);
    });
    
    setPreviewText(preview);
  }, [config.content]);

  const getExampleValue = (tagKey: string): string => {
    const examples: {[key: string]: string} = {
      '#Categoria': 'Smartphone',
      '#Modello': 'iPhone 14 Pro',
      '#Seriale': 'ABC123456789',
      '#Stato': 'Nuovo',
      '#Descrizione': 'Smartphone aziendale per uso lavorativo',
      '#IMEI1': '123456789012345',
      '#IMEI2': '987654321098765',
      '#Numero_Telefono': '+39 123 456 7890',
      '#PIN': '1234',
      '#PUK': '12345678',
      '#ICCID': '89390123456789012345',
      '#NMU': 'NMU001',
      '#Operatore': 'TIM',
      '#Fornitore': 'Apple Store',
      '#Numero_Fattura': 'FAT-2024-001',
      '#Nome_Dipendente': 'Mario Rossi',
      '#Sede': 'Milano - Via Roma 123',
      '#Area': 'Ufficio IT',
      '#Data_Assegnazione': new Date().toLocaleDateString('it-IT'),
      '#Numero_Richiesta': 'REQ-2024-001'
    };
    return examples[tagKey] || `[${tagKey}]`;
  };

  const insertTag = (tag: string) => {
    const textarea = document.getElementById('content-textarea') as HTMLTextAreaElement;
    if (textarea) {
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const newContent = config.content.substring(0, start) + tag + config.content.substring(end);
      setConfig({ ...config, content: newContent });
      
      // Riposiziona il cursore dopo il tag inserito
      setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(start + tag.length, start + tag.length);
      }, 0);
    }
  };

  const saveTemplate = () => {
    const templateName = prompt('Nome del template:');
    if (templateName) {
      const newTemplates = { ...savedTemplates, [templateName]: { ...config } };
      setSavedTemplates(newTemplates);
      localStorage.setItem('pdfBuilderTemplates', JSON.stringify(newTemplates));
      toast.success(`Template "${templateName}" salvato`);
    }
  };

  const loadTemplate = (templateName: string) => {
    if (savedTemplates[templateName]) {
      setConfig(savedTemplates[templateName]);
      toast.success(`Template "${templateName}" caricato`);
    }
  };

  const deleteTemplate = (templateName: string) => {
    if (confirm(`Vuoi eliminare il template "${templateName}"?`)) {
      const newTemplates = { ...savedTemplates };
      delete newTemplates[templateName];
      setSavedTemplates(newTemplates);
      localStorage.setItem('pdfBuilderTemplates', JSON.stringify(newTemplates));
      toast.success(`Template "${templateName}" eliminato`);
    }
  };

  const saveConfig = () => {
    localStorage.setItem('pdfBuilderConfig', JSON.stringify(config));
    toast.success('Configurazione salvata');
  };

  const generatePDF = () => {
    try {
      const doc = new jsPDF();
      
      // Imposta font e dimensioni
      const fontMap: {[key: string]: string} = {
        'helvetica': 'helvetica',
        'times': 'times',
        'courier': 'courier'
      };
      
      doc.setFont(fontMap[config.fontFamily] || 'helvetica');
      
      // Titolo
      doc.setFontSize(16);
      doc.setFont(fontMap[config.fontFamily], 'bold');
      doc.text(config.title, config.margins.left, config.margins.top);
      
      // Contenuto
      doc.setFontSize(config.fontSize);
      doc.setFont(fontMap[config.fontFamily], 'normal');
      
      const pageWidth = doc.internal.pageSize.width;
      const maxWidth = pageWidth - config.margins.left - config.margins.right;
      
      // Sostituisce i tag con valori di esempio per la generazione
      let content = config.content;
      databaseTags.forEach(tag => {
        const exampleValue = getExampleValue(tag.key);
        content = content.replace(new RegExp(tag.key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), exampleValue);
      });
      
      const lines = doc.splitTextToSize(content, maxWidth);
      let y = config.margins.top + 20;
      
      lines.forEach((line: string) => {
        if (y > doc.internal.pageSize.height - config.margins.bottom) {
          doc.addPage();
          y = config.margins.top;
        }
        
        let x = config.margins.left;
        if (config.textAlign === 'center') {
          x = pageWidth / 2;
        } else if (config.textAlign === 'right') {
          x = pageWidth - config.margins.right;
        }
        
        doc.text(line, x, y, { align: config.textAlign === 'justify' ? undefined : config.textAlign });
        y += config.fontSize * config.lineHeight;
      });
      
      doc.save(`${config.title.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`);
      toast.success('PDF generato con successo');
    } catch (error) {
      console.error('Errore nella generazione del PDF:', error);
      toast.error('Errore nella generazione del PDF');
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>🔧 Configuratore PDF Avanzato</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          
          {/* Configurazione base */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="title">Titolo Documento</Label>
              <Input
                id="title"
                value={config.title}
                onChange={(e) => setConfig({...config, title: e.target.value})}
                placeholder="Titolo del documento"
              />
            </div>
            <div>
              <Label htmlFor="font-family">Carattere</Label>
              <Select value={config.fontFamily} onValueChange={(value) => setConfig({...config, fontFamily: value})}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="helvetica">Helvetica</SelectItem>
                  <SelectItem value="times">Times</SelectItem>
                  <SelectItem value="courier">Courier</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="font-size">Dimensione Carattere</Label>
              <Input
                id="font-size"
                type="number"
                min="8"
                max="24"
                value={config.fontSize}
                onChange={(e) => setConfig({...config, fontSize: parseInt(e.target.value)})}
              />
            </div>
            <div>
              <Label htmlFor="text-align">Allineamento</Label>
              <Select value={config.textAlign} onValueChange={(value: any) => setConfig({...config, textAlign: value})}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="left">Sinistra</SelectItem>
                  <SelectItem value="center">Centro</SelectItem>
                  <SelectItem value="right">Destra</SelectItem>
                  <SelectItem value="justify">Giustificato</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Separator />

          {/* Tag disponibili */}
          <div>
            <Label>Tag Database Disponibili</Label>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
              Clicca su un tag per inserirlo nel testo. I tag verranno sostituiti con i dati reali durante la generazione del PDF.
            </p>
            <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto p-3 border rounded-md bg-gray-50 dark:bg-gray-800">
              {databaseTags.map((tag) => (
                <Badge
                  key={tag.key}
                  variant="outline"
                  className="cursor-pointer hover:bg-blue-100 dark:hover:bg-blue-900"
                  onClick={() => insertTag(tag.key)}
                  title={tag.description}
                >
                  {tag.label}
                </Badge>
              ))}
            </div>
          </div>

          <Separator />

          {/* Editor contenuto */}
          <div>
            <Label htmlFor="content-textarea">Contenuto Documento</Label>
            <Textarea
              id="content-textarea"
              value={config.content}
              onChange={(e) => setConfig({...config, content: e.target.value})}
              className="min-h-[300px] font-mono text-sm"
              placeholder="Inserisci il contenuto del documento. Usa i tag # per inserire dati dal database."
            />
          </div>

          <Separator />

          {/* Preview */}
          <div>
            <Label>Anteprima (con dati di esempio)</Label>
            <div className="p-4 border rounded-md bg-white dark:bg-gray-800 max-h-60 overflow-y-auto">
              <h3 className="font-bold text-lg mb-4">{config.title}</h3>
              <div className="whitespace-pre-wrap text-sm" style={{
                fontFamily: config.fontFamily,
                fontSize: `${config.fontSize}px`,
                textAlign: config.textAlign,
                lineHeight: config.lineHeight
              }}>
                {previewText}
              </div>
            </div>
          </div>

          <Separator />

          {/* Template management */}
          <div>
            <Label>Gestione Template</Label>
            <div className="flex flex-wrap gap-2 mt-2">
              <Button variant="outline" onClick={saveTemplate}>
                💾 Salva Template
              </Button>
              {Object.keys(savedTemplates).map((templateName) => (
                <div key={templateName} className="flex gap-1">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => loadTemplate(templateName)}
                  >
                    {templateName}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => deleteTemplate(templateName)}
                    className="text-red-600 hover:text-red-700"
                  >
                    ✕
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Azioni */}
          <div className="flex justify-end space-x-4 pt-4">
            <Button variant="outline" onClick={saveConfig}>
              💾 Salva Configurazione
            </Button>
            <Button onClick={generatePDF} className="bg-blue-600 hover:bg-blue-700">
              📄 Genera PDF
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdvancedPDFBuilder;
