"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { it } from "date-fns/locale";
import { CalendarIcon, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export type FormData = {
  numeroRichiesta: string;
  nome: string;
  cognome: string;
  codiceFiscale: string;
  sede: string;
  area: string;
  note: string;
  data: Date;
  beni: Array<{
    categoria: string;
    seriale: string;
    mt: string;
    modello: string;
    stato: string;
    note?: string;
    imei1?: string;
    imei2?: string;
    pin?: string;
    puk?: string;
    iccid?: string;
    nmu?: string;
    operatore?: string;
    refRiassegnazione?: string;
    descrizione?: string;
    fornitore?: string;
    numeroFattura?: string;
    numeroTelefono?: string;
  }>;
};

interface DataFormProps {
  onSubmit: (data: FormData) => void;
}

const CATEGORIE = [
  "Notebook",
  "Pc Fisso",
  "Monitor",
  "Smartphone",
  "SIM",
  "Accessori",
  "Altro"
];

const AREE = [
  "Amministrazione",
  "Direzione",
  "Tecnica",
  "Logistica",
  "Laboratorio",
  "Sviluppo",
  "Altro"
];

export function DataForm({ onSubmit }: DataFormProps) {
  const [numeroRichiesta, setNumeroRichiesta] = useState("");
  const [nome, setNome] = useState("");
  const [cognome, setCognome] = useState("");
  const [codiceFiscale, setCodiceFiscale] = useState("");
  const [sede, setSede] = useState("");
  const [sedeAltro, setSedeAltro] = useState("");
  const [area, setArea] = useState("");
  const [areaAltro, setAreaAltro] = useState("");
  const [note, setNote] = useState("");
  const [data, setData] = useState<Date>(new Date());
  const [beni, setBene] = useState<Array<{
    categoria: string;
    seriale: string;
    mt: string;
    modello: string;
    stato: string;
    note?: string;
    imei1?: string;
    imei2?: string;
    pin?: string;
    puk?: string;
    iccid?: string;
    nmu?: string;
    operatore?: string;
    refRiassegnazione?: string;
    descrizione?: string;
    fornitore?: string;
    numeroFattura?: string;
    numeroTelefono?: string;
  }>>([
    {
      categoria: "",
      seriale: "",
      mt: "",
      modello: "",
      stato: "nuovo",
      note: "",
      imei1: "",
      imei2: "",
      pin: "",
      puk: "",
      iccid: "",
      nmu: "",
      operatore: "",
      refRiassegnazione: "",
      descrizione: "",
      fornitore: "",
      numeroFattura: "",
      numeroTelefono: ""
    }
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Combine the protocol number with the year from the selected date
    const year = format(data, "yy");
    const numeroRichiestaCompleto = `${numeroRichiesta}/${year}`;
    
    // Combine nome and cognome
    const nomeCompleto = `${nome} ${cognome}`;
    
    // Use sedeAltro if "Altro" is selected and sedeAltro has a value
    const sedeValue = sede === "Altro" && sedeAltro ? sedeAltro : sede;
    
    // Use areaAltro if "Altro" is selected and areaAltro has a value
    const areaValue = area === "Altro" && areaAltro ? areaAltro : area;
    
    onSubmit({
      numeroRichiesta: numeroRichiestaCompleto,
      nome: nomeCompleto,
      cognome,
      codiceFiscale,
      sede: sedeValue,
      area: areaValue,
      note,
      data,
      beni
    });
    // Reset form
    setNumeroRichiesta("");
    setNome("");
    setCognome("");
    setCodiceFiscale("");
    setSede("");
    setSedeAltro("");
    setArea("");
    setAreaAltro("");
    setNote("");
    setBene([{
      categoria: "",
      seriale: "",
      mt: "",
      modello: "",
      stato: "nuovo",
      note: "",
      imei1: "",
      imei2: "",
      pin: "",
      puk: "",
      iccid: "",
      nmu: "",
      operatore: "",
      refRiassegnazione: "",
      descrizione: "",
      fornitore: "",
      numeroFattura: "",
      numeroTelefono: ""
    }]);
  };

  const addBene = () => {
    setBene([
      ...beni,
      {
        categoria: "",
        seriale: "",
        mt: "",
        modello: "",
        stato: "nuovo",
        note: "",
        imei1: "",
        imei2: "",
        pin: "",
        puk: "",
        iccid: "",
        nmu: "",
        operatore: "",
        refRiassegnazione: "",
        descrizione: "",
        fornitore: "",
        numeroFattura: "",
        numeroTelefono: ""
      }
    ]);
  };

  const removeBene = (index: number) => {
    const newBene = [...beni];
    newBene.splice(index, 1);
    setBene(newBene);
  };

  const updateBene = (index: number, field: string, value: string) => {
    const newBene = [...beni];
    // @ts-ignore
    newBene[index][field] = value;
    setBene(newBene);
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      onSubmit={handleSubmit}
      className="space-y-6 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700"
    >
      <h2 className="text-xl font-semibold flex items-center gap-2 mb-4">
        <span className="h-5 w-5 rounded-full bg-brand-600 flex items-center justify-center text-white text-xs font-bold">1</span>
        <span className="text-brand-700 dark:text-brand-400 font-bold">Informazioni Richiesta</span>
      </h2>
      
      <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Prot
            </label>
            <div className="flex mt-1">
              <Input
                placeholder="Max 8 caratteri"
                value={numeroRichiesta}
                onChange={(e) => {
                  const value = e.target.value;
                  if (value.length <= 8) {
                    setNumeroRichiesta(value);
                  }
                }}
                maxLength={8}
                className="h-10 bg-white dark:bg-gray-700 rounded-r-none"
              />
              <div className="flex items-center px-3 bg-gray-100 dark:bg-gray-600 text-sm font-medium text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-500 rounded-r-md">
                /{format(data, "yy")}
              </div>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Il formato sarà {numeroRichiesta || "XXX"}/{format(data, "yy")} (max 8 caratteri)
            </p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Data
            </label>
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
                  onSelect={(selectedDate) => selectedDate && setData(selectedDate)}
                  locale={it}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>
        
        <div>
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Nome
          </label>
          <Input
            placeholder="Inserisci nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className="mt-1 h-10 bg-white dark:bg-gray-700"
          />
        </div>
        
        <div>
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Cognome
          </label>
          <Input
            placeholder="Inserisci cognome"
            value={cognome}
            onChange={(e) => setCognome(e.target.value)}
            className="mt-1 h-10 bg-white dark:bg-gray-700"
          />
        </div>
        
        <div>
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            C/F
          </label>
          <Input
            placeholder="Inserisci codice fiscale"
            value={codiceFiscale}
            onChange={(e) => setCodiceFiscale(e.target.value)}
            className="mt-1 h-10 bg-white dark:bg-gray-700"
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Area
            </label>
            <select
              className="w-full p-2 border rounded-md bg-white dark:bg-gray-700 text-sm h-10 mt-1"
              value={area}
              onChange={(e) => setArea(e.target.value)}
            >
              <option value="">Seleziona area</option>
              {AREE.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
            {area === "Altro" && (
              <div className="mt-2">
                <Input
                  placeholder="Inserisci area"
                  value={areaAltro}
                  onChange={(e) => setAreaAltro(e.target.value)}
                  className="h-10 bg-white dark:bg-gray-700"
                />
              </div>
            )}
          </div>
          
          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Sede
            </label>
            <select
              className="w-full p-2 border rounded-md bg-white dark:bg-gray-700 text-sm h-10 mt-1"
              value={sede}
              onChange={(e) => setSede(e.target.value)}
            >
              <option value="">Seleziona sede</option>
              <option value="Ragusa">Ragusa</option>
              <option value="Catania">Catania</option>
              <option value="Palermo">Palermo</option>
              <option value="Bari">Bari</option>
              <option value="Roma">Roma</option>
              <option value="Altro">Altro</option>
            </select>
            {sede === "Altro" && (
              <div className="mt-2">
                <Input
                  placeholder="Inserisci sede"
                  value={sedeAltro}
                  onChange={(e) => setSedeAltro(e.target.value)}
                  className="h-10 bg-white dark:bg-gray-700"
                />
              </div>
            )}
          </div>
        </div>
        
        <div className="sm:col-span-1 md:col-span-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Note
          </label>
          <Textarea
            placeholder="Inserisci eventuali note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="mt-1 bg-white dark:bg-gray-700"
            rows={2}
          />
        </div>
      </div>

      <div className="border-t pt-6">
        <div className="flex items-center gap-2 mb-4">
          <span className="h-5 w-5 rounded-full bg-brand-600 flex items-center justify-center text-white text-xs font-bold">2</span>
          <h2 className="text-xl font-semibold text-brand-700 dark:text-brand-400">Beni Assegnati</h2>
        </div>
        
        {beni.map((bene, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="space-y-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600 mb-4"
          >
            <div className="flex justify-between items-center">
              <h3 className="font-medium text-gray-700 dark:text-gray-300">
                Bene {index + 1}
              </h3>
              {beni.length > 1 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => removeBene(index)}
                  className="text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/30"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>
            
            <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Categoria
                </label>
                <select
                  className="w-full p-2 border rounded-md bg-white dark:bg-gray-700 text-sm h-10 mt-1"
                  value={bene.categoria}
                  onChange={(e) => updateBene(index, "categoria", e.target.value)}
                >
                  <option value="">Seleziona categoria</option>
                  {CATEGORIE.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Seriale
                </label>
                <Input
                  placeholder="Inserisci seriale"
                  value={bene.seriale}
                  onChange={(e) => updateBene(index, "seriale", e.target.value)}
                  className="mt-1 h-10 bg-white dark:bg-gray-700"
                />
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  M/T
                </label>
                <Input
                  placeholder="Inserisci M/T"
                  value={bene.mt}
                  onChange={(e) => updateBene(index, "mt", e.target.value)}
                  className="mt-1 h-10 bg-white dark:bg-gray-700"
                />
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Modello
                </label>
                <Input
                  placeholder="Inserisci modello"
                  value={bene.modello}
                  onChange={(e) => updateBene(index, "modello", e.target.value)}
                  className="mt-1 h-10 bg-white dark:bg-gray-700"
                />
              </div>
              
              {bene.categoria === "SIM" && (
                <>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Numero di Telefono
                    </label>
                    <Input
                      placeholder="Inserisci numero di telefono"
                      value={bene.numeroTelefono || ""}
                      onChange={(e) => updateBene(index, "numeroTelefono", e.target.value)}
                      className="mt-1 h-10 bg-white dark:bg-gray-700"
                    />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Operatore
                    </label>
                    <Input
                      placeholder="Inserisci operatore"
                      value={bene.operatore || ""}
                      onChange={(e) => updateBene(index, "operatore", e.target.value)}
                      className="mt-1 h-10 bg-white dark:bg-gray-700"
                    />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      PIN
                    </label>
                    <Input
                      placeholder="Inserisci PIN"
                      value={bene.pin || ""}
                      onChange={(e) => updateBene(index, "pin", e.target.value)}
                      className="mt-1 h-10 bg-white dark:bg-gray-700"
                    />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      PUK
                    </label>
                    <Input
                      placeholder="Inserisci PUK"
                      value={bene.puk || ""}
                      onChange={(e) => updateBene(index, "puk", e.target.value)}
                      className="mt-1 h-10 bg-white dark:bg-gray-700"
                    />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      ICCID
                    </label>
                    <Input
                      placeholder="Inserisci ICCID"
                      value={bene.iccid || ""}
                      onChange={(e) => updateBene(index, "iccid", e.target.value)}
                      className="mt-1 h-10 bg-white dark:bg-gray-700"
                    />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      NMU
                    </label>
                    <Input
                      placeholder="Inserisci NMU"
                      value={bene.nmu || ""}
                      onChange={(e) => updateBene(index, "nmu", e.target.value)}
                      className="mt-1 h-10 bg-white dark:bg-gray-700"
                    />
                  </div>
                </>
              )}
              
              {bene.categoria === "Smartphone" && (
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    IMEI 1
                  </label>
                  <Input
                    placeholder="Inserisci IMEI 1"
                    value={bene.imei1 || ""}
                    onChange={(e) => updateBene(index, "imei1", e.target.value)}
                    className="mt-1 h-10 bg-white dark:bg-gray-700"
                  />
                </div>
              )}
              
              {bene.categoria === "Smartphone" && (
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    IMEI 2
                  </label>
                  <Input
                    placeholder="Inserisci IMEI 2"
                    value={bene.imei2 || ""}
                    onChange={(e) => updateBene(index, "imei2", e.target.value)}
                    className="mt-1 h-10 bg-white dark:bg-gray-700"
                  />
                </div>
              )}
              
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Descrizione
                </label>
                <Textarea
                  placeholder="Inserisci descrizione"
                  value={bene.descrizione || ""}
                  onChange={(e) => updateBene(index, "descrizione", e.target.value)}
                  className="mt-1 bg-white dark:bg-gray-700"
                  rows={2}
                />
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Stato
                </label>
                <select
                  className="w-full p-2 border rounded-md bg-white dark:bg-gray-700 text-sm h-10 mt-1"
                  value={bene.stato}
                  onChange={(e) => updateBene(index, "stato", e.target.value)}
                >
                  <option value="nuovo">Nuovo</option>
                  <option value="vecchio">Riassegnato</option>
                </select>
              </div>
              
              {bene.stato === "vecchio" && (
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Provenienza (REF)
                  </label>
                  <Input
                    placeholder="Inserisci provenienza"
                    value={bene.refRiassegnazione || ""}
                    onChange={(e) => updateBene(index, "refRiassegnazione", e.target.value)}
                    className="mt-1 h-10 bg-white dark:bg-gray-700"
                  />
                </div>
              )}
              
              {bene.stato === "nuovo" && (
                <>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Fornitore
                    </label>
                    <Input
                      placeholder="Inserisci fornitore"
                      value={bene.fornitore || ""}
                      onChange={(e) => updateBene(index, "fornitore", e.target.value)}
                      className="mt-1 h-10 bg-white dark:bg-gray-700"
                    />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      N° Fattura
                    </label>
                    <Input
                      placeholder="Inserisci numero fattura"
                      value={bene.numeroFattura || ""}
                      onChange={(e) => updateBene(index, "numeroFattura", e.target.value)}
                      className="mt-1 h-10 bg-white dark:bg-gray-700"
                    />
                  </div>
                </>
              )}
              
              <div className="md:col-span-2 lg:col-span-3">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Note
                </label>
                <Textarea
                  placeholder="Inserisci eventuali note"
                  value={bene.note || ""}
                  onChange={(e) => updateBene(index, "note", e.target.value)}
                  className="mt-1 bg-white dark:bg-gray-700"
                  rows={2}
                />
              </div>
            </div>
          </motion.div>
        ))}
        
        <Button
          type="button"
          variant="outline"
          onClick={addBene}
          className="w-full border-dashed border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
        >
          + Aggiungi Altro Bene
        </Button>
      </div>

      <Button
        type="submit"
        className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg shadow"
      >
        ✅ Salva Assegnazione
      </Button>
    </motion.form>
  );
}
