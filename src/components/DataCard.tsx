"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Trash2, CalendarIcon, Tag, FileText, Printer, Phone, Fingerprint, Key, Lock } from "lucide-react";
import { format } from "date-fns";
import { it } from "date-fns/locale";
import { motion } from "framer-motion";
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
      pin?: string;
      puk?: string;
      iccid?: string;
      nmu?: string;
      operatore?: string;
      provenienza?: string;
      descrizione?: string;
      fornitore?: string;
      numeroFattura?: string;
    }>;
  };
  onDelete: (id: string) => void;
}

export function DataCard({ data, onDelete }: DataCardProps) {
  const handleGeneratePDF = () => {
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

      // Campi specifici per SIM
      if (bene.categoria === "SIM") {
        if (bene.numeroTelefono) {
          const telefonoText = `  Numero di Telefono: ${bene.numeroTelefono}`;
          doc.setFont("helvetica", "normal");
          doc.text(telefonoText, margin, y);
          y += 8;
        }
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
            onClick={() => {
              const doc = new jsPDF();
              const pageWidth = doc.internal.pageSize.width;
              const margin = 20;
              let y = 30;

              // Oggetto
              doc.setFontSize(12);
              doc.setFont("helvetica", "bold");
              doc.text("Oggetto: assegnazione beni aziendali", margin, y);
              y += 15;

              // Saluto
              doc.setFont("helvetica", "normal");
              doc.text(`Gent. Sig. ${data.nome},`, margin, y);
              y += 10;

              // Testo principale
              doc.setFontSize(11);
              doc.text("Con la presente Le vengono assegnati i seguenti beni:", margin, y);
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
              doc.text(`Data, ${format(new Date(), "PPP", { locale: it })}`, margin, y);

              doc.save(`assegnazione_${data.numeroRichiesta}.pdf`);
            }}
          >
            <Printer className="h-4 w-4 mr-2" />
            PDF Assegnazione
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="text-green-600 hover:text-green-800 hover:bg-green-50 w-full border-green-200 dark:border-green-900"
            onClick={handleGeneratePDF}
          >
            <Printer className="h-4 w-4 mr-2" />
            PDF Restituzione
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}