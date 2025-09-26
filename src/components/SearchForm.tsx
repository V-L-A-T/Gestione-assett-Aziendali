"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Filter, Printer, RefreshCw, Search, Tag } from "lucide-react";
import { format } from "date-fns";
import { it } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { motion } from "framer-motion";

interface SearchFormProps {
  onSearch: (filters: {
    searchTerm: string;
    seriale: string;
    nome: string;
    cognome: string;
    provenienza: string;
    data: Date | undefined;
    categoria: string;
    numeroTelefono: string;
  }) => void;
  onPrint: () => void;
}

export function SearchForm({ onSearch, onPrint }: SearchFormProps) {
  const [seriale, setSeriale] = useState("");
  const [nome, setNome] = useState("");
  const [cognome, setCognome] = useState("");
  const [provenienza, setProvenienza] = useState("");
  const [data, setData] = useState<Date | undefined>(undefined);
  const [categoria, setCategoria] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [numeroTelefono, setNumeroTelefono] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ searchTerm, seriale, nome, cognome, provenienza, data, categoria, numeroTelefono });
  };

  const handleReset = () => {
    setSeriale("");
    setNome("");
    setCognome("");
    setProvenienza("");
    setData(undefined);
    setCategoria("");
    setSearchTerm("");
    setNumeroTelefono("");
    onSearch({
      searchTerm: "",
      seriale: "",
      nome: "",
      cognome: "",
      provenienza: "",
      data: undefined,
      categoria: "",
      numeroTelefono: "",
    });
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      onSubmit={handleSubmit}
      className="space-y-4 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700"
    >
      <h2 className="text-xl font-semibold flex items-center gap-2 mb-4">
        <Filter className="h-5 w-5 text-brand-600" />
        <span className="text-brand-700 dark:text-brand-400 font-bold">Filtri di Ricerca</span>
      </h2>
      
      <div className="space-y-4">
        {/* Ricerca testuale globale */}
        <div>
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Cerca in tutti i campi</label>
          <Input
            placeholder="Cerca in tutti i campi..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="mt-1 h-10 bg-white dark:bg-gray-700"
          />
        </div>
        
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Seriale</label>
            <Input
              placeholder="Cerca per seriale"
              value={seriale}
              onChange={(e) => setSeriale(e.target.value)}
              className="mt-1 h-10 bg-white dark:bg-gray-700"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Nome</label>
            <Input
              placeholder="Cerca per nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="mt-1 h-10 bg-white dark:bg-gray-700"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Cognome</label>
            <Input
              placeholder="Cerca per cognome"
              value={cognome}
              onChange={(e) => setCognome(e.target.value)}
              className="mt-1 h-10 bg-white dark:bg-gray-700"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Numero di Telefono</label>
            <Input
              placeholder="Cerca per numero di telefono"
              value={numeroTelefono}
              onChange={(e) => setNumeroTelefono(e.target.value)}
              className="mt-1 h-10 bg-white dark:bg-gray-700"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Categoria</label>
            <select
              className="w-full p-2 border rounded-md bg-white dark:bg-gray-700 text-sm h-10"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
            >
              <option value="">Tutte le categorie</option>
              <option value="Notebook">Notebook</option>
              <option value="Pc Fisso">Pc Fisso</option>
              <option value="Monitor">Monitor</option>
              <option value="Smartphone">Smartphone</option>
              <option value="SIM">SIM</option>
              <option value="Accessori">Accessori</option>
              <option value="Altro">Altro</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Provenienza</label>
            <Input
              placeholder="Cerca per provenienza"
              value={provenienza}
              onChange={(e) => setProvenienza(e.target.value)}
              className="mt-1 h-10 bg-white dark:bg-gray-700"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Data</label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start font-normal h-10",
                    !data && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {data ? format(data, "PPP", { locale: it }) : "Seleziona data"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={data}
                  onSelect={setData}
                  locale={it}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-3 justify-center">
        <Button
          type="submit"
          className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-6 rounded-lg shadow"
        >
          <Search className="h-4 w-4 mr-2" />
          Cerca 🕵️‍♂️
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={handleReset}
          className="border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-semibold py-2 px-6 rounded-lg"
        >
          <RefreshCw className="h-4 w-4 mr-2" />
          Azzera Filtri
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onPrint}
          className="border-blue-300 dark:border-blue-600 text-blue-700 dark:text-blue-300 font-semibold py-2 px-6 rounded-lg"
        >
          <Printer className="h-4 w-4 mr-2" />
          Stampa PDF
        </Button>
      </div>
    </motion.form>
  );
}