"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trash2, Tag, CalendarIcon, FileText, Phone, Fingerprint, Key, Lock } from "lucide-react";
import { useState } from "react";
import { format } from "date-fns";
import { it } from "date-fns/locale";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";

export type FormData = {
  numeroRichiesta: string;
  nome: string;
  sede: string;
  area: string;
  note: string;
  data: Date;
  beni: Array<{
    categoria: string;
    seriale: string;
    modello: string;
    stato: "nuovo" | "vecchio";
    note?: string;
    numeroTelefono?: string;
    imei1?: string;
    imei2?: string;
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

interface DataFormProps {
  onSubmit: (data: FormData) => void;
}

export function DataForm({ onSubmit }: DataFormProps) {
  const [formData, setFormData] = useState({
    numeroRichiesta: "",
    nome: "",
    sede: "",
    area: "",
    note: "",
    data: new Date(),
  });

  const [beni, setBene] = useState<Array<{
    id: string;
    categoria: string;
    seriale: string;
    modello: string;
    stato: "nuovo" | "vecchio";
    note?: string;
    numeroTelefono?: string;
    imei1?: string;
    imei2?: string;
    pin?: string;
    puk?: string;
    iccid?: string;
    nmu?: string;
    operatore?: string;
    provenienza?: string;
    descrizione?: string;
    fornitore?: string;
    numeroFattura?: string;
  }>>([
    {
      id: "1",
      categoria: "",
      seriale: "",
      modello: "",
      stato: "nuovo",
      note: "",
      numeroTelefono: "",
      imei1: "",
      imei2: "",
      pin: "",
      puk: "",
      iccid: "",
      nmu: "",
      operatore: "",
      provenienza: "",
      descrizione: "",
      fornitore: "",
      numeroFattura: "",
    },
  ]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBeneChange = (id: string, field: string, value: string) => {
    setBene((prev) =>
      prev.map((bene) =>
        bene.id === id
          ? { ...bene, [field]: value }
          : bene
      )
    );
  };

  const addBene = () => {
    setBene((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        categoria: "",
        seriale: "",
        modello: "",
        stato: "nuovo",
        note: "",
        numeroTelefono: "",
        imei1: "",
        imei2: "",
        pin: "",
        puk: "",
        iccid: "",
        nmu: "",
        operatore: "",
        provenienza: "",
        descrizione: "",
        fornitore: "",
        numeroFattura: "",
      },
    ]);
  };

  const removeBene = (id: string) => {
    if (beni.length > 1) {
      setBene((prev) => prev.filter((bene) => bene.id !== id));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedBene = beni.map(({ id, ...bene }) => {
      // Pulizia dei campi vuoti
      const cleaned = { ...bene };
      Object.keys(cleaned).forEach(key => {
        if (cleaned[key as keyof typeof cleaned] === '') {
          delete cleaned[key as keyof typeof cleaned];
        }
      });
      return cleaned;
    });
    
    onSubmit({
      ...formData,
      beni: cleanedBene,
    });
    
    // Reset form
    setFormData({
      numeroRichiesta: "",
      nome: "",
      sede: "",
      area: "",
      note: "",
      data: new Date(),
    });
    setBene([
      {
        id: "1",
        categoria: "",
        seriale: "",
        modello: "",
        stato: "nuovo",
        note: "",
        numeroTelefono: "",
        imei1: "",
        imei2: "",
        pin: "",
        puk: "",
        iccid: "",
        nmu: "",
        operatore: "",
        provenienza: "",
        descrizione: "",
        fornitore: "",
        numeroFattura: "",
      },
    ]);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Riferimento
          </label>
          <Input
            name="numeroRichiesta"
            value={formData.numeroRichiesta}
            onChange={handleInputChange}
            placeholder="Inserisci riferimento"
            className="mt-1 h-10 bg-white dark:bg-gray-700"
            required
          />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Nome
          </label>
          <Input
            name="nome"
            value={formData.nome}
            onChange={handleInputChange}
            placeholder="Inserisci nome"
            className="mt-1 h-10 bg-white dark:bg-gray-700"
            required
          />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Sede
          </label>
          <Input
            name="sede"
            value={formData.sede}
            onChange={handleInputChange}
            placeholder="Inserisci sede"
            className="mt-1 h-10 bg-white dark:bg-gray-700"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Area
          </label>
          <Input
            name="area"
            value={formData.area}
            onChange={handleInputChange}
            placeholder="Inserisci area"
            className="mt-1 h-10 bg-white dark:bg-gray-700"
          />
        </div>
      </div>
      
      <div>
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Note
        </label>
        <Textarea
          name="note"
          value={formData.note}
          onChange={handleInputChange}
          placeholder="Inserisci note aggiuntive"
          className="mt-1 bg-white dark:bg-gray-700"
        />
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
                "w-full justify-start font-normal h-10 mt-1",
                !formData.data && "text-muted-foreground"
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {formData.data ? format(formData.data, "PPP", { locale: it }) : "Seleziona data"}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={formData.data}
              onSelect={(date) => date && setFormData(prev => ({ ...prev, data: date }))}
              locale={it}
              initialFocus
            />
          </PopoverContent>
        </Popover>
      </div>

      <div className="border-t pt-6">
        <h3 className="text-lg font-medium mb-4 text-gray-800 dark:text-white flex items-center gap-2">
          <Tag className="h-5 w-5 text-brand-600" />
          Beni da Assegnare
        </h3>
        
        {beni.map((bene, index) => (
          <div key={bene.id} className="mb-8 p-6 bg-white dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 relative">
            {beni.length > 1 && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-2 top-2 text-gray-500 hover:text-red-600"
                onClick={() => removeBene(bene.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
            
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Categoria
                </label>
                <Select
                  value={bene.categoria}
                  onValueChange={(value) => handleBeneChange(bene.id, "categoria", value)}
                >
                  <SelectTrigger className="mt-1 h-10 bg-white dark:bg-gray-700">
                    <SelectValue placeholder="Seleziona categoria" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Notebook">Notebook</SelectItem>
                    <SelectItem value="Pc Fisso">PC Fisso</SelectItem>
                    <SelectItem value="Monitor">Monitor</SelectItem>
                    <SelectItem value="Smartphone">Smartphone</SelectItem>
                    <SelectItem value="SIM">SIM</SelectItem>
                    <SelectItem value="Accessori">Accessori</SelectItem>
                    <SelectItem value="Altro">Altro</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Stato
                </label>
                <Select
                  value={bene.stato}
                  onValueChange={(value) => handleBeneChange(bene.id, "stato", value as "nuovo" | "vecchio")}
                >
                  <SelectTrigger className="mt-1 h-10 bg-white dark:bg-gray-700">
                    <SelectValue placeholder="Seleziona stato" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="nuovo">Nuovo</SelectItem>
                    <SelectItem value="vecchio">Riassegnato</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Modello
                </label>
                <Input
                  value={bene.modello}
                  onChange={(e) => handleBeneChange(bene.id, "modello", e.target.value)}
                  placeholder="Inserisci modello"
                  className="mt-1 h-10 bg-white dark:bg-gray-700"
                  required
                />
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Seriale
                </label>
                <Input
                  value={bene.seriale}
                  onChange={(e) => handleBeneChange(bene.id, "seriale", e.target.value)}
                  placeholder="Inserisci seriale"
                  className="mt-1 h-10 bg-white dark:bg-gray-700"
                  required
                />
              </div>
              
              {bene.categoria === "SIM" && (
                <>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Numero di Telefono
                    </label>
                    <Input
                      type="tel"
                      value={bene.numeroTelefono}
                      onChange={(e) => handleBeneChange(bene.id, "numeroTelefono", e.target.value)}
                      placeholder="Inserisci numero di telefono"
                      className="mt-1 h-10 bg-white dark:bg-gray-700"
                    />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Operatore
                    </label>
                    <Input
                      value={bene.operatore}
                      onChange={(e) => handleBeneChange(bene.id, "operatore", e.target.value)}
                      placeholder="Inserisci operatore"
                      className="mt-1 h-10 bg-white dark:bg-gray-700"
                    />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      PIN
                    </label>
                    <Input
                      type="text"
                      value={bene.pin}
                      onChange={(e) => handleBeneChange(bene.id, "pin", e.target.value)}
                      placeholder="Inserisci PIN"
                      className="mt-1 h-10 bg-white dark:bg-gray-700"
                    />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      PUK
                    </label>
                    <Input
                      type="text"
                      value={bene.puk}
                      onChange={(e) => handleBeneChange(bene.id, "puk", e.target.value)}
                      placeholder="Inserisci PUK"
                      className="mt-1 h-10 bg-white dark:bg-gray-700"
                    />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      ICCID
                    </label>
                    <Input
                      value={bene.iccid}
                      onChange={(e) => handleBeneChange(bene.id, "iccid", e.target.value)}
                      placeholder="Inserisci ICCID"
                      className="mt-1 h-10 bg-white dark:bg-gray-700"
                    />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      NMU
                    </label>
                    <Input
                      value={bene.nmu}
                      onChange={(e) => handleBeneChange(bene.id, "nmu", e.target.value)}
                      placeholder="Inserisci NMU"
                      className="mt-1 h-10 bg-white dark:bg-gray-700"
                    />
                  </div>
                </>
              )}
              
              {bene.categoria === "Smartphone" && (
                <div className="md:col-span-2">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        IMEI 1
                      </label>
                      <Input
                        value={bene.imei1}
                        onChange={(e) => handleBeneChange(bene.id, "imei1", e.target.value)}
                        placeholder="Inserisci IMEI 1"
                        className="mt-1 h-10 bg-white dark:bg-gray-700"
                      />
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        IMEI 2
                      </label>
                      <Input
                        value={bene.imei2}
                        onChange={(e) => handleBeneChange(bene.id, "imei2", e.target.value)}
                        placeholder="Inserisci IMEI 2"
                        className="mt-1 h-10 bg-white dark:bg-gray-700"
                      />
                    </div>
                  </div>
                </div>
              )}
              
              <div className="md:col-span-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Note
                </label>
                <Textarea
                  value={bene.note}
                  onChange={(e) => handleBeneChange(bene.id, "note", e.target.value)}
                  placeholder="Inserisci note aggiuntive"
                  className="mt-1 bg-white dark:bg-gray-700"
                />
              </div>
              
              {bene.stato === "vecchio" && (
                <div className="md:col-span-2">
                  <div className="p-4 bg-yellow-50 dark:bg-yellow-900/30 rounded-lg border border-yellow-100 dark:border-yellow-900/50">
                    <h4 className="text-sm font-medium text-yellow-800 dark:text-yellow-300 mb-2 flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      Dati per Riassegnazione
                    </h4>
                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Provenienza
                      </label>
                      <Input
                        value={bene.provenienza}
                        onChange={(e) => handleBeneChange(bene.id, "provenienza", e.target.value)}
                        placeholder="Inserisci provenienza"
                        className="mt-1 h-10 bg-white dark:bg-gray-700"
                      />
                    </div>
                  </div>
                </div>
              )}
              
              {bene.stato === "nuovo" && (
                <div className="md:col-span-2">
                  <div className="p-4 bg-green-50 dark:bg-green-900/30 rounded-lg border border-green-100 dark:border-green-900/50">
                    <h4 className="text-sm font-medium text-green-800 dark:text-green-300 mb-2 flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      Dati di Fornitura
                    </h4>
                    <div className="grid gap-6 md:grid-cols-2">
                      <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Fornitore
                        </label>
                        <Input
                          value={bene.fornitore}
                          onChange={(e) => handleBeneChange(bene.id, "fornitore", e.target.value)}
                          placeholder="Inserisci fornitore"
                          className="mt-1 h-10 bg-white dark:bg-gray-700"
                        />
                      </div>
                      
                      <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Numero Fattura
                        </label>
                        <Input
                          value={bene.numeroFattura}
                          onChange={(e) => handleBeneChange(bene.id, "numeroFattura", e.target.value)}
                          placeholder="Inserisci numero fattura"
                          className="mt-1 h-10 bg-white dark:bg-gray-700"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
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
        className="w-full bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-700 hover:to-brand-800 text-white font-semibold py-2 px-6 rounded-lg shadow"
      >
        Salva Assegnazione
      </Button>
    </form>
  );
}