"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Trash2, CalendarIcon, Tag, FileText, Printer, Phone, Fingerprint } from "lucide-react";
import { format } from "date-fns";
import { it } from "date-fns/locale";
import { motion } from "framer-motion";
import { generateAssignmentPDF } from "@/components/AssignmentPDF";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

interface DataCardProps {
  data: {
    id: string;
    numeroRichiesta: string;
    nome: string;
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
      provenienza?: string;
      descrizione?: string;
      fornitore?: string;
      numeroFattura?: string;
      dimensioni?: string;
      risoluzione?: string;
      tipoSchermo?: string;
      frequenzaAggiornamento?: string;
    }>;
  };
  onDelete: (id: string) => void;
}

export function DataCard({ data, onDelete }: DataCardProps) {
  const handleGeneratePDF = () => {
    generateAssignmentPDF({
      beni: data.beni,
      nome: data.nome,
      data: data.data,
      numeroRichiesta: data.numeroRichiesta,
    });
  };

  const handleGenerateReturnPDF = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.width;
    const margin = 20;
    let y = 30;

    // Oggetto
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text("Oggetto: Restituzione beni aziendali", margin, y);
    y += 15;

    // Saluto
    doc.setFont("helvetica", "normal");
    doc.text(`Egr. Sig. ${data.nome},`, margin, y);
    y += 10;

    // Testo principale
    doc.setFontSize(11);
    doc.text("in riferimento al Contratto di assunzione stipulato tra le parti,", margin, y);
    y += 8;
    doc.text("con la presente prendiamo atto della riconsegna in data odierna", margin, y);
    y += 8;
    doc.text("dei seguenti beni aziendali a lei assegnati:", margin, y);
    y += 10;

    // Elenco dei beni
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

      // Specifiche Monitor
      if (bene.categoria === "Monitor") {
        if (bene.dimensioni) {
          const dimensioniText = `  Dimensioni: ${bene.dimensioni}`;
          doc.setFont("helvetica", "normal");
          doc.text(dimensioniText, margin, y);
          y += 8;
        }
        
        if (bene.risoluzione) {
          const risoluzioneText = `  Risoluzione: ${bene.risoluzione}`;
          doc.setFont("helvetica", "normal");
          doc.text(risoluzioneText, margin, y);
          y += 8;
        }
        
        if (bene.tipoSchermo) {
          const tipoSchermoText = `  Tipo Schermo: ${bene.tipoSchermo}`;
          doc.setFont("helvetica", "normal");
          doc.text(tipoSchermoText, margin, y);
          y += 8;
        }
        
        if (bene.frequenzaAggiornamento) {
          const frequenzaText = `  Frequenza Aggiornamento: ${bene.frequenzaAggiornamento}`;
          doc.setFont("helvetica", "normal");
          doc.text(frequenzaText, margin, y);
          y += 8;
        }
      }

      // IMEI
      if (bene.imei) {
        const imeiText = `  IMEI: ${bene.imei}`;
        doc.setFont("helvetica", "normal");
        doc.text(imeiText, margin, y);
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

      // Provenienza (solo per stato "vecchio")
      if (bene.stato === "vecchio" && bene.provenienza) {
        const provenienzaText = `  Provenienza: ${bene.provenienza}`;
        doc.setFont("helvetica", "normal");
        doc.text(provenienzaText, margin, y);
        y += 8;
      }

      y += 2;
    });

    y += 10;
    
    // Attestazione
    doc.setFont("helvetica", "normal");
    doc.text("Come responsabile dell’Azienda il Sig. Bellio Antonio attesta", margin, y);
    y += 8;
    doc.text("che per quantità e stato gli oggetti sono integri e conformi", margin, y);
    y += 8;
    doc.text("a quanto consegnato.", margin, y);
    y += 15;

    // Saluti
    doc.text("Cogliamo l’occasione per porgere distinti saluti.", margin, y);
    y += 20;

    // Data
    doc.text(`Ragusa lì ${format(new Date(), "PPP", { locale: it })}`, margin, y);

    doc.save(`restituzione_${data.numeroRichiesta}.pdf`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.02 }}
    >
      <Card className="flex flex-col justify-between h-full transition-all duration-300 hover:shadow-lg border-l-4 border-l-brand-500 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900">
        <CardHeader className="pb-4">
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
            <span className="text-xs px-2 py-1 rounded-full font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
              {data.beni.length} bene{data.beni.length !== 1 ? 'i' : ''}
            </span>
          </div>
          <div className="mt-4 space-y-2 text-sm">
            {data.sede && (
              <p className="flex items-center gap-2">
                <span className="font-medium text-gray-700 dark:text-gray-300">Sede:</span>
                <span className="text-brand-600 dark:text-brand-300">{data.sede}</span>
              </p>
            )}
            {data.area && (
              <p className="flex items-center gap-2">
                <span className="font-medium text-gray-700 dark:text-gray-300">Area:</span>
                <span className="text-brand-600 dark:text-brand-300">{data.area}</span>
              </p>
            )}
            {data.note && (
              <p className="flex items-center gap-2">
                <span className="font-medium text-gray-700 dark:text-gray-300">Note:</span>
                <span className="text-brand-600 dark:text-brand-300">{data.note}</span>
              </p>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-4 flex-1">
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
                  <h5 className="font-medium text-blue-700 dark:text-blue-300 mb-2">Specifiche Monitor</h5>
                  {bene.dimensioni && (
                    <p className="flex items-center gap-2 text-sm">
                      <span className="font-medium text-gray-700 dark:text-gray-300">Dimensioni:</span>
                      <span className="text-gray-800 dark:text-gray-200">{bene.dimensioni}</span>
                    </p>
                  )}
                  {bene.risoluzione && (
                    <p className="flex items-center gap-2 text-sm">
                      <span className="font-medium text-gray-700 dark:text-gray-300">Risoluzione:</span>
                      <span className="text-gray-800 dark:text-gray-200">{bene.risoluzione}</span>
                    </p>
                  )}
                  {bene.tipoSchermo && (
                    <p className="flex items-center gap-2 text-sm">
                      <span className="font-medium text-gray-700 dark:text-gray-300">Tipo Schermo:</span>
                      <span className="text-gray-800 dark:text-gray-200">{bene.tipoSchermo}</span>
                    </p>
                  )}
                  {bene.frequenzaAggiornamento && (
                    <p className="flex items-center gap-2 text-sm">
                      <span className="font-medium text-gray-700 dark:text-gray-300">Frequenza Aggiornamento:</span>
                      <span className="text-gray-800 dark:text-gray-200">{bene.frequenzaAggiornamento}</span>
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
              {bene.categoria === "SIM" && bene.numeroTelefono && (
                <p className="flex items-center gap-2 text-sm bg-green-50 dark:bg-green-900/30 p-2 rounded">
                  <Phone className="h-4 w-4 text-green-500" />
                  <span className="font-medium text-green-700 dark:text-green-300">Numero di Telefono:</span>
                  <span className="text-gray-800 dark:text-gray-200">{bene.numeroTelefono}</span>
                </p>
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
        </CardContent>
        <CardFooter className="pt-4 flex flex-col gap-2">
          <Button
            variant="outline"
            size="sm"
            className="text-red-600 hover:text-red-800 hover:bg-red-50 w-full border-red-200 dark:border-red-900"
            onClick={() => onDelete(data.id)}
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Elimina Richiesta
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="text-blue-600 hover:text-blue-800 hover:bg-blue-50 w-full border-blue-200 dark:border-blue-900"
            onClick={handleGeneratePDF}
          >
            <Printer className="h-4 w-4 mr-2" />
            PDF Assegnazione
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="text-green-600 hover:text-green-800 hover:bg-green-50 w-full border-green-200 dark:border-green-900"
            onClick={handleGenerateReturnPDF}
          >
            <Printer className="h-4 w-4 mr-2" />
            PDF Restituzione
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}