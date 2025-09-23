"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Trash2, CalendarIcon, Tag, Phone, Fingerprint, Plus, Printer } from "lucide-react";
import { format } from "date-fns";
import { it } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export type FormData = {
  numeroRichiesta: string;
  nome: string;
  data: Date;
  beni: Array<{
    categoria: string;
    seriale: string;
    modello: string;
    stato: string;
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
    numeroFattura?: string;
    fornitore?: string;
  }>;
};

interface DataFormProps {
  onSubmit: (data: FormData) => void;
}

const CATEGORIE = [
  "Notebook",
  "Pc Fisso",
  "Smartphone",
  "SIM",
  "Accessori",
  "Altro",
] as const;

type Categoria = typeof CATEGORIE[number];

export function DataForm({ onSubmit }: DataFormProps) {
  const [numeroRichiesta, setNumeroRichiesta] = useState("");
  const [nome, setNome] = useState("");
  const [data, setData] = useState<Date>(new Date());
  const [beni, setBene] = useState<Array<{
    id: string;
    categoria: Categoria;
    seriale: string;
    modello: string;
    stato: "nuovo" | "ref";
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
    numeroFattura?: string;
    fornitore?: string;
  }>>([
    {
      id: "1",
      categoria: "Notebook",
      seriale: "",
      modello: "",
      stato: "nuovo",
      note: "",
    },
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!numeroRichiesta.trim()) {
      alert("Per favore inserisci il numero di richiesta.");
      return;
    }
    if (!nome.trim()) {
      alert("Per favore inserisci il nome.");
      return;
    }

    const beniValidi = beni.filter(bene => {
      if (bene.categoria === "Smartphone" || bene.categoria === "SIM") {
        return bene.stato;
      }
      return bene.categoria && bene.seriale && bene.modello && bene.stato;
    });

    if (beniValidi.length === 0) {
      alert("Per favore inserisci almeno un bene valido.");
      return;
    }

    onSubmit({
      numeroRichiesta,
      nome,
      data,
      beni: beniValidi.map(({ id, ...rest }) => rest)
    });

    // Resetta il form
    setNumeroRichiesta("");
    setNome("");
    setData(new Date());
    setBene([
      {
        id: "1",
        categoria: "Notebook",
        seriale: "",
        modello: "",
        stato: "nuovo",
        note: "",
      },
    ]);
  };

  const addBene = () => {
    setBene([
      ...beni,
      {
        id: Date.now().toString(),
        categoria: "Notebook",
        seriale: "",
        modello: "",
        stato: "nuovo",
        note: "",
      },
    ]);
  };

  const removeBene = (id: string) => {
    setBene(beni.filter((bene) => bene.id !== id));
  };

  const updateBene = (
    id: string,
    field: keyof (typeof beni)[0],
    value: string
  ) => {
    setBene(
      beni.map((bene) =>
        bene.id === id
          ? { ...bene, [field]: value }
          : bene
      )
    );
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      onSubmit={handleSubmit}
      className="space-y-6 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700"
    >
      <h2 className="text-xl font-semibold flex items-center gap-2 mb-6">
        <Tag className="h-5 w-5 text-brand-600" />
        <span className="text-brand-700 dark:text-brand-400 font-bold">Nuova Assegnazione</span>
      </h2>
      
      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Numero Assegnazione
          </label>
          <Input
            placeholder="Inserisci numero assegnazione"
            value={numeroRichiesta}
            onChange={(e) => setNumeroRichiesta(e.target.value)}
            className="mt-1 h-10 bg-white dark:bg-gray-700"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Nome e Cognome
          </label>
          <Input
            placeholder="Inserisci nome e cognome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className="mt-1 h-10 bg-white dark:bg-gray-700"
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

      <div className="border-t pt-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium text-gray-800 dark:text-white">
            Beni da Assegnare
          </h3>
          <Button
            type="button"
            onClick={addBene}
            variant="outline"
            size="sm"
            className="flex items-center gap-2 bg-green-50 hover:bg-green-100 text-green-700 dark:text-green-300 font-semibold"
          >
            <Plus className="h-4 w-4" />
            Aggiungi Bene
          </Button>
        </div>

        {beni.map((bene, index) => (
          <motion.div
            key={bene.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="mb-6 p-4 border rounded-lg bg-gray-50 dark:bg-gray-700/50"
          >
            <div className="flex justify-between items-center mb-4">
              <h4 className="font-medium text-gray-700 dark:text-gray-300">
                Bene {index + 1}
              </h4>
              {beni.length > 1 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => removeBene(bene.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2">
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Categoria
                </label>
                <select
                  className="w-full p-2 border rounded-md bg-white dark:bg-gray-700 text-sm h-10 mt-1"
                  value={bene.categoria}
                  onChange={(e) =>
                    updateBene(bene.id, "categoria", e.target.value as Categoria)
                  }
                >
                  {CATEGORIE.map((categoria) => (
                    <option key={categoria} value={categoria}>
                      {categoria}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Stato del Bene
                </label>
                <select
                  className="w-full p-2 border rounded-md bg-white dark:bg-gray-700 text-sm h-10 mt-1"
                  value={bene.stato}
                  onChange={(e) =>
                    updateBene(bene.id, "stato", e.target.value as "nuovo" | "ref")
                  }
                >
                  <option value="nuovo">Nuovo</option>
                  <option value="ref">Ref.</option>
                </select>
              </div>

              {bene.stato === "nuovo" && (
                <>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Numero Fattura
                    </label>
                    <Input
                      placeholder="Inserisci numero fattura"
                      value={bene.numeroFattura || ""}
                      onChange={(e) =>
                        updateBene(bene.id, "numeroFattura", e.target.value)
                      }
                      className="mt-1 h-10 bg-white dark:bg-gray-700"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Fornitore
                    </label>
                    <Input
                      placeholder="Inserisci fornitore"
                      value={bene.fornitore || ""}
                      onChange={(e) =>
                        updateBene(bene.id, "fornitore", e.target.value)
                      }
                      className="mt-1 h-10 bg-white dark:bg-gray-700"
                    />
                  </div>
                </>
              )}

              {(bene.categoria === "Notebook" || 
                bene.categoria === "Pc Fisso" || 
                bene.categoria === "Accessori" || 
                bene.categoria === "Altro") && (
                <>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Seriale
                    </label>
                    <Input
                      placeholder="Inserisci seriale"
                      value={bene.seriale}
                      onChange={(e) =>
                        updateBene(bene.id, "seriale", e.target.value)
                      }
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
                      onChange={(e) =>
                        updateBene(bene.id, "modello", e.target.value)
                      }
                      className="mt-1 h-10 bg-white dark:bg-gray-700"
                    />
                  </div>
                </>
              )}

              {bene.categoria === "Smartphone" && (
                <>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Numero di Telefono
                    </label>
                    <div className="flex mt-1">
                      <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 dark:bg-gray-700 dark:border-gray-600 text-gray-500 dark:text-gray-400 text-sm">
                        <Phone className="h-4 w-4" />
                      </span>
                      <Input
                        type="tel"
                        placeholder="Inserisci numero di telefono"
                        value={bene.numeroTelefono || ""}
                        onChange={(e) =>
                          updateBene(bene.id, "numeroTelefono", e.target.value)
                        }
                        className="rounded-l-none h-10 bg-white dark:bg-gray-700"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      IMEI 1
                    </label>
                    <div className="flex mt-1">
                      <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 dark:bg-gray-700 dark:border-gray-600 text-gray-500 dark:text-gray-400 text-sm">
                        <Fingerprint className="h-4 w-4" />
                      </span>
                      <Input
                        placeholder="Inserisci IMEI 1"
                        value={bene.imei1 || ""}
                        onChange={(e) =>
                          updateBene(bene.id, "imei1", e.target.value)
                        }
                        className="rounded-l-none h-10 bg-white dark:bg-gray-700"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      IMEI 2
                    </label>
                    <div className="flex mt-1">
                      <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 dark:bg-gray-700 dark:border-gray-600 text-gray-500 dark:text-gray-400 text-sm">
                        <Fingerprint className="h-4 w-4" />
                      </span>
                      <Input
                        placeholder="Inserisci IMEI 2"
                        value={bene.imei2 || ""}
                        onChange={(e) =>
                          updateBene(bene.id, "imei2", e.target.value)
                        }
                        className="rounded-l-none h-10 bg-white dark:bg-gray-700"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      PIN
                    </label>
                    <Input
                      placeholder="Inserisci PIN"
                      value={bene.pin || ""}
                      onChange={(e) =>
                        updateBene(bene.id, "pin", e.target.value)
                      }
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
                      onChange={(e) =>
                        updateBene(bene.id, "puk", e.target.value)
                      }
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
                      onChange={(e) =>
                        updateBene(bene.id, "iccid", e.target.value)
                      }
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
                      onChange={(e) =>
                        updateBene(bene.id, "nmu", e.target.value)
                      }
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
                      onChange={(e) =>
                        updateBene(bene.id, "operatore", e.target.value)
                      }
                      className="mt-1 h-10 bg-white dark:bg-gray-700"
                    />
                  </div>
                </>
              )}

              {bene.categoria === "SIM" && (
                <>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Numero di Telefono
                    </label>
                    <div className="flex mt-1">
                      <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 dark:bg-gray-700 dark:border-gray-600 text-gray-500 dark:text-gray-400 text-sm">
                        <Phone className="h-4 w-4" />
                      </span>
                      <Input
                        type="tel"
                        placeholder="Inserisci numero di telefono"
                        value={bene.numeroTelefono || ""}
                        onChange={(e) =>
                          updateBene(bene.id, "numeroTelefono", e.target.value)
                        }
                        className="rounded-l-none h-10 bg-white dark:bg-gray-700"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      PIN
                    </label>
                    <Input
                      placeholder="Inserisci PIN"
                      value={bene.pin || ""}
                      onChange={(e) =>
                        updateBene(bene.id, "pin", e.target.value)
                      }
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
                      onChange={(e) =>
                        updateBene(bene.id, "puk", e.target.value)
                      }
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
                      onChange={(e) =>
                        updateBene(bene.id, "iccid", e.target.value)
                      }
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
                      onChange={(e) =>
                        updateBene(bene.id, "nmu", e.target.value)
                      }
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
                      onChange={(e) =>
                        updateBene(bene.id, "operatore", e.target.value)
                      }
                      className="mt-1 h-10 bg-white dark:bg-gray-700"
                    />
                  </div>
                </>
              )}

              <div className="sm:col-span-1 md:col-span-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Provenienza
                </label>
                <Input
                  placeholder="Inserisci provenienza"
                  value={bene.provenienza || ""}
                  onChange={(e) =>
                    updateBene(bene.id, "provenienza", e.target.value)
                  }
                  className="mt-1 h-10 bg-white dark:bg-gray-700"
                />
              </div>

              <div className="sm:col-span-1 md:col-span-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Descrizione
                </label>
                <Input
                  placeholder="Inserisci descrizione"
                  value={bene.descrizione || ""}
                  onChange={(e) =>
                    updateBene(bene.id, "descrizione", e.target.value)
                  }
                  className="mt-1 h-10 bg-white dark:bg-gray-700"
                />
              </div>

              <div className="sm:col-span-1 md:col-span-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Note
                </label>
                <textarea
                  placeholder="Inserisci eventuali note"
                  value={bene.note || ""}
                  onChange={(e) =>
                    updateBene(bene.id, "note", e.target.value)
                  }
                  className="w-full p-2 border rounded-md bg-white dark:bg-gray-700 text-sm mt-1 h-20 resize-none"
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <Button
        type="submit"
        className="w-full bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-700 hover:to-brand-800 text-white font-semibold py-3 px-8 rounded-lg shadow transition-all duration-200"
      >
        <Printer className="h-4 w-4 mr-2" />
        Aggiungi Assegnazione
      </Button>
    </motion.form>
  );
}