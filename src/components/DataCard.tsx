"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash2, CalendarIcon, Tag, FileText, Printer, Phone, Fingerprint, Key, Lock, ChevronDown, ChevronUp, Settings } from "lucide-react";
import { format } from "date-fns";
import { it } from "date-fns/locale";
import { motion } from "framer-motion";
import { useState } from "react";
import { generateAssignmentHTMLPDF, generateReturnHTMLPDF } from "@/components/HTMLPDFGenerator";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel
} from "@/components/ui/dropdown-menu";

interface DataCardProps {
  data: {
    id: string;
    numeroRichiesta: string;
    nome: string;
    codiceFiscale?: string;
    sede: string;
    area: string;
    note: string;
    data: Date;
    beni: Array<{
      id: string;
      categoria: string;
      seriale: string;
      modello: string;
      stato: string;
      note?: string;
      numeroTelefono?: string;
      imei?: string;
      imei1?: string;
      imei2?: string;
      pin?: string;
      puk?: string;
      iccid?: string;
      nmu?: string;
      operatore?: string;
      provenienza?: string;
      refRiassegnazione?: string;
      descrizione?: string;
      fornitore?: string;
      numeroFattura?: string;
    }>;
  };
  onDelete: (id: string) => void;
}

export function DataCard({ data, onDelete }: DataCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  const generatePDFData = () => {
    console.log('🔍 Debug DataCard - Dati originali:', data);
    
    const pdfData = {
      beni: data.beni.map(bene => ({
        categoria: bene.categoria,
        modello: bene.modello,
        seriale: bene.seriale,
        numeroTelefono: bene.numeroTelefono,
        imei: bene.imei || bene.imei1 || undefined,
        imei1: bene.imei1 || bene.imei || undefined,
        imei2: bene.imei2 || undefined,
        descrizione: bene.descrizione || undefined,
        note: bene.note || undefined,
        operatore: bene.operatore || undefined,
        pin: bene.pin || undefined,
        puk: bene.puk || undefined,
        iccid: bene.iccid || undefined,
        nmu: bene.nmu || undefined,
        fornitore: bene.fornitore || undefined,
        numeroFattura: bene.numeroFattura || undefined,
        mt: bene.stato || undefined,
      })),
      nome: data.nome,
      codiceFiscale: data.codiceFiscale || undefined,
      data: new Date(data.data),
      numeroRichiesta: data.numeroRichiesta,
      sede: data.sede || undefined,
      area: data.area || undefined,
    };
    
    console.log('📊 Debug DataCard - Dati per PDF:', pdfData);
    console.log('🔢 Numero richiesta passato:', pdfData.numeroRichiesta);
    
    return pdfData;
  };

  const handleGenerateAssignmentPDF = (templateName?: string) => {
    const pdfData = generatePDFData();
    
    if (templateName) {
      // Carica il template selezionato
      const savedTemplates = JSON.parse(localStorage.getItem('assignmentPDFTemplates') || '{}');
      const template = savedTemplates[templateName];
      if (template) {
        // Salva temporaneamente il template selezionato
        const originalText = localStorage.getItem('pdfAssignmentText');
        localStorage.setItem('pdfAssignmentText', template.text);
        
        // Genera il PDF
        generateAssignmentHTMLPDF(pdfData);
        
        // Ripristina il template originale
        if (originalText) {
          localStorage.setItem('pdfAssignmentText', originalText);
        }
        return;
      }
    }
    
    // Usa il template di default
    generateAssignmentHTMLPDF(pdfData);
  };

  const handleGenerateReturnPDF = (templateName?: string) => {
    const pdfData = generatePDFData();
    
    if (templateName) {
      // Carica il template selezionato
      const savedTemplates = JSON.parse(localStorage.getItem('returnPDFTemplates') || '{}');
      const template = savedTemplates[templateName];
      if (template) {
        // Salva temporaneamente il template selezionato
        const originalText = localStorage.getItem('pdfReturnText');
        localStorage.setItem('pdfReturnText', template.text);
        
        // Genera il PDF
        generateReturnHTMLPDF(pdfData);
        
        // Ripristina il template originale
        if (originalText) {
          localStorage.setItem('pdfReturnText', originalText);
        }
        return;
      }
    }
    
    // Usa il template di default
    generateReturnHTMLPDF(pdfData);
  };

  // Funzioni per ottenere i template salvati
  const getAssignmentTemplates = () => {
    const saved = localStorage.getItem('assignmentPDFTemplates');
    return saved ? JSON.parse(saved) : {};
  };

  const getReturnTemplates = () => {
    const saved = localStorage.getItem('returnPDFTemplates');
    return saved ? JSON.parse(saved) : {};
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="h-full"
    >
      <Card className="flex flex-col h-full transition-all duration-300 hover:shadow-lg border-l-4 border-l-brand-500 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900">
        <CardHeader className="pb-4 cursor-pointer" onClick={toggleExpand}>
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Tag className="h-3 w-3 text-brand-500" />
                <span className="text-xs font-medium text-brand-600 dark:text-brand-300 bg-brand-50 dark:bg-brand-900/30 px-2 py-1 rounded">
                  {data.numeroRichiesta}
                </span>
              </div>
              <CardTitle className="text-lg font-bold text-brand-700 dark:text-brand-400">
                Richiesta di {data.nome}
              </CardTitle>
              <CardDescription className="text-sm">
                {format(new Date(data.data), "PPP", { locale: it })}
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs px-2 py-1 rounded-full font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                {data.beni.length} bene{data.beni.length !== 1 ? 'i' : ''}
              </span>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleExpand();
                }}
              >
                {isExpanded ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>
          {data.sede && (
            <p className="text-sm mt-2">
              <span className="font-medium text-gray-700 dark:text-gray-300">Sede:</span>
              <span className="text-brand-600 dark:text-brand-300 ml-1">{data.sede}</span>
            </p>
          )}
          {data.area && (
            <p className="text-sm">
              <span className="font-medium text-gray-700 dark:text-gray-300">Area:</span>
              <span className="text-brand-600 dark:text-brand-300 ml-1">{data.area}</span>
            </p>
          )}
        </CardHeader>
        
        <CardContent className="flex-1 overflow-hidden">
          {!isExpanded ? (
            // Preview mode - show only first 2 items
            <div className="space-y-3">
              {data.beni.slice(0, 2).map((bene, index) => (
                <div key={bene.id} className="border-l-2 border-l-gray-200 dark:border-l-gray-700 pl-3 py-1">
                  <div className="flex items-center gap-2">
                    <Tag className="h-3 w-3 text-gray-500" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{bene.categoria}</span>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    <span className="font-medium">Modello:</span> {bene.modello}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    <span className="font-medium">Seriale:</span> {bene.seriale}
                  </p>
                  <p className="text-xs">
                    <span className="font-medium">Stato:</span>
                    <span className={`ml-1 text-xs px-1 py-0.5 rounded-full font-medium ${
                      bene.stato === "nuovo"
                        ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                        : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                    }`}>
                      {bene.stato === "nuovo" ? "Nuovo" : "Riassegnato"}
                    </span>
                  </p>
                </div>
              ))}
              {data.beni.length > 2 && (
                <p className="text-xs text-gray-500 dark:text-gray-400 italic">
                  + {data.beni.length - 2} altro
                </p>
              )}
            </div>
          ) : (
            // Expanded mode - show all details
            <div className="space-y-4">
              {data.beni.map((bene, index) => (
                <div key={bene.id} className="border-l-2 border-l-gray-200 dark:border-l-gray-700 pl-4 py-2 space-y-2">
                  <div className="flex items-center gap-2">
                    <Tag className="h-4 w-4 text-gray-500" />
                    <span className="font-medium text-gray-700 dark:text-gray-300">{bene.categoria}</span>
                  </div>
                  <p className="flex items-center gap-2 text-sm">
                    <span className="font-medium text-gray-700 dark:text-gray-300">Modello:</span>
                    <span className="text-brand-600 dark:text-brand-300">{bene.modello}</span>
                  </p>
                  <p className="flex items-center gap-2 text-sm">
                    <span className="font-medium text-gray-700 dark:text-gray-300">Seriale:</span>
                    <span className="text-brand-600 dark:text-brand-300 font-mono text-sm">{bene.seriale}</span>
                  </p>
                  {bene.categoria === "Monitor" && (
                    <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg border border-blue-100 dark:border-blue-900/50">
                      <h5 className="font-medium text-blue-700 dark:text-blue-300 mb-2">Dati Fornitura</h5>
                      {bene.fornitore && (
                        <p className="flex items-center gap-2 text-sm">
                          <span className="font-medium text-gray-700 dark:text-gray-300">Fornitore:</span>
                          <span className="text-gray-800 dark:text-gray-200">{bene.fornitore}</span>
                        </p>
                      )}
                      {bene.numeroFattura && (
                        <p className="flex items-center gap-2 text-sm">
                          <span className="font-medium text-gray-700 dark:text-gray-300">Numero Fattura:</span>
                          <span className="text-gray-800 dark:text-gray-200">{bene.numeroFattura}</span>
                        </p>
                      )}
                    </div>
                  )}
                  <p className="flex items-center gap-2 text-sm">
                    <span className="font-medium text-gray-700 dark:text-gray-300">Stato:</span>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                      bene.stato === "nuovo"
                        ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                        : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                    }`}>
                      {bene.stato === "nuovo" ? "Nuovo" : "Riassegnato"}
                    </span>
                  </p>
                  {bene.stato === "nuovo" && (bene.fornitore || bene.numeroFattura) && (
                    <div className="p-3 bg-green-50 dark:bg-green-900/30 rounded-lg border border-green-100 dark:border-green-900/50">
                      <h5 className="font-medium text-green-700 dark:text-green-300 mb-2">Dati Fornitura</h5>
                      {bene.fornitore && (
                        <p className="flex items-center gap-2 text-sm">
                          <span className="font-medium text-gray-700 dark:text-gray-300">Fornitore:</span>
                          <span className="text-gray-800 dark:text-gray-200">{bene.fornitore}</span>
                        </p>
                      )}
                      {bene.numeroFattura && (
                        <p className="flex items-center gap-2 text-sm">
                          <span className="font-medium text-gray-700 dark:text-gray-300">Numero Fattura:</span>
                          <span className="text-gray-800 dark:text-gray-200">{bene.numeroFattura}</span>
                        </p>
                      )}
                    </div>
                  )}
                  {bene.categoria === "SIM" && (
                    <div className="space-y-2 p-3 bg-purple-50 dark:bg-purple-900/30 rounded-lg border border-purple-100 dark:border-purple-900/50">
                      <h5 className="font-medium text-purple-700 dark:text-purple-300 flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                          <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
                          <line x1="12" y1="18" x2="12" y2="18"></line>
                        </svg>
                        Dati SIM
                      </h5>
                      {bene.numeroTelefono && (
                        <p className="flex items-center gap-2 text-sm">
                          <Phone className="h-4 w-4 text-purple-500" />
                          <span className="font-medium text-purple-700 dark:text-purple-300">Numero di Telefono:</span>
                          <span className="text-gray-800 dark:text-gray-200">{bene.numeroTelefono}</span>
                        </p>
                      )}
                      {bene.operatore && (
                        <p className="flex items-center gap-2 text-sm">
                          <span className="font-medium text-purple-700 dark:text-purple-300">Operatore:</span>
                          <span className="text-gray-800 dark:text-gray-200">{bene.operatore}</span>
                        </p>
                      )}
                      {bene.pin && (
                        <p className="flex items-center gap-2 text-sm">
                          <Key className="h-4 w-4 text-purple-500" />
                          <span className="font-medium text-purple-700 dark:text-purple-300">PIN:</span>
                          <span className="text-gray-800 dark:text-gray-200">{bene.pin}</span>
                        </p>
                      )}
                      {bene.puk && (
                        <p className="flex items-center gap-2 text-sm">
                          <Lock className="h-4 w-4 text-purple-500" />
                          <span className="font-medium text-purple-700 dark:text-purple-300">PUK:</span>
                          <span className="text-gray-800 dark:text-gray-200">{bene.puk}</span>
                        </p>
                      )}
                      {bene.iccid && (
                        <p className="flex items-center gap-2 text-sm">
                          <span className="font-medium text-purple-700 dark:text-purple-300">ICCID:</span>
                          <span className="text-gray-800 dark:text-gray-200">{bene.iccid}</span>
                        </p>
                      )}
                      {bene.nmu && (
                        <p className="flex items-center gap-2 text-sm">
                          <span className="font-medium text-purple-700 dark:text-purple-300">NMU:</span>
                          <span className="text-gray-800 dark:text-gray-200">{bene.nmu}</span>
                        </p>
                      )}
                    </div>
                  )}
                  {bene.categoria === "Smartphone" && bene.imei && (
                    <p className="flex items-center gap-2 text-sm bg-blue-50 dark:bg-blue-900/30 p-2 rounded">
                      <Fingerprint className="h-4 w-4 text-blue-500" />
                      <span className="font-medium text-blue-700 dark:text-blue-300">IMEI:</span>
                      <span className="text-gray-800 dark:text-gray-200">{bene.imei}</span>
                    </p>
                  )}
                  {bene.note && (
                    <p className="flex items-center gap-2 text-sm bg-blue-50 dark:bg-blue-900/30 p-2 rounded">
                      <FileText className="h-4 w-4 text-blue-500" />
                      <span className="font-medium text-blue-700 dark:text-blue-300">Note:</span>
                      <span className="text-gray-800 dark:text-gray-200">{bene.note}</span>
                    </p>
                  )}
                  {bene.stato === "vecchio" && bene.provenienza && (
                    <p className="flex items-center gap-2 text-sm bg-yellow-50 dark:bg-yellow-900/30 p-2 rounded">
                      <span className="font-medium text-yellow-700 dark:text-yellow-300">Provenienza:</span>
                      <span className="text-gray-800 dark:text-gray-200">{bene.provenienza}</span>
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
        
        <CardFooter className="pt-4 flex flex-col gap-2">
          <Button
            variant="outline"
            size="sm"
            className="text-red-600 hover:text-red-800 hover:bg-red-50 w-full border-red-200 dark:border-red-900"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(data.id);
            }}
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Elimina Richiesta
          </Button>
          {/* Dropdown per PDF Assegnazione */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="text-blue-600 hover:text-blue-800 hover:bg-blue-50 w-full border-blue-200 dark:border-blue-900"
                onClick={(e) => e.stopPropagation()}
              >
                <Printer className="h-4 w-4 mr-2" />
                PDF Assegnazione
                <ChevronDown className="h-3 w-3 ml-2" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>Template Assegnazione</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={(e) => {
                  e.stopPropagation();
                  handleGenerateAssignmentPDF();
                }}
              >
                <Printer className="h-4 w-4 mr-2" />
                Template Predefinito
              </DropdownMenuItem>
              {(() => {
                const templates = getAssignmentTemplates();
                const templateNames = Object.keys(templates);
                
                return templateNames.map((templateName) => (
                  <DropdownMenuItem
                    key={templateName}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleGenerateAssignmentPDF(templateName);
                    }}
                  >
                    <Settings className="h-4 w-4 mr-2" />
                    {templateName}
                  </DropdownMenuItem>
                ));
              })()}
              {Object.keys(getAssignmentTemplates()).length === 0 && (
                <DropdownMenuItem disabled>
                  <span className="text-gray-500 italic">Nessun template salvato</span>
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Dropdown per PDF Restituzione */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="text-green-600 hover:text-green-800 hover:bg-green-50 w-full border-green-200 dark:border-green-900"
                onClick={(e) => e.stopPropagation()}
              >
                <Printer className="h-4 w-4 mr-2" />
                PDF Restituzione
                <ChevronDown className="h-3 w-3 ml-2" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>Template Restituzione</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={(e) => {
                  e.stopPropagation();
                  handleGenerateReturnPDF();
                }}
              >
                <Printer className="h-4 w-4 mr-2" />
                Template Predefinito
              </DropdownMenuItem>
              {(() => {
                const templates = getReturnTemplates();
                const templateNames = Object.keys(templates);
                
                return templateNames.map((templateName) => (
                  <DropdownMenuItem
                    key={templateName}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleGenerateReturnPDF(templateName);
                    }}
                  >
                    <Settings className="h-4 w-4 mr-2" />
                    {templateName}
                  </DropdownMenuItem>
                ));
              })()}
              {Object.keys(getReturnTemplates()).length === 0 && (
                <DropdownMenuItem disabled>
                  <span className="text-gray-500 italic">Nessun template salvato</span>
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
