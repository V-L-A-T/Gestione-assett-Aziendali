"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash2, CalendarIcon, Tag, FileText, Printer, Phone, Fingerprint } from "lucide-react";
import { format } from "date-fns";
import { it } from "date-fns/locale";
import { motion } from "framer-motion";
import { generateAssignmentPDF } from "@/components/AssignmentPDF";

interface DataCardProps {
  data: {
    id: string;
    numeroRichiesta: string;
    nome: string;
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
    }>;
  };
  onDelete: (id: string) => void;
}

export function DataCard({ data, onDelete }: DataCardProps) {
  const handleGeneratePDF = () => {
    data.beni.forEach(bene => {
      generateAssignmentPDF({
        categoria: bene.categoria,
        modello: bene.modello,
        seriale: bene.seriale,
        note: bene.note,
        nome: data.nome,
        data: data.data,
        numeroTelefono: bene.numeroTelefono,
        imei: bene.imei,
      });
    });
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
              <p className="flex items-center gap-2 text-sm">
                <span className="font-medium text-gray-700 dark:text-gray-300">Stato:</span>
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                  bene.stato === "nuovo"
                    ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                    : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                }`}>
                  {bene.stato === "nuovo" ? "Nuovo" : "Vecchio"}
                </span>
              </p>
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
        </CardFooter>
      </Card>
    </motion.div>
  );
}