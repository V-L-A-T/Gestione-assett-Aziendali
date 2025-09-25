import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Plus, Trash2 } from "lucide-react";
import { format } from "date-fns";
import { it } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";

export type FormData = {
  numeroSequenziale: string;
  numeroRichiesta: string;
  nome: string;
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

type Category = "Notebook" | "Pc Fisso" | "Monitor" | "Smartphone" | "SIM" | "Accessori" | "Altro";

export function DataForm({ onSubmit }: { onSubmit: (data: FormData) => void }) {
  const [numeroSequenziale, setNumeroSequenziale] = useState("");
  const [numeroRichiesta, setNumeroRichiesta] = useState("");
  const [nome, setNome] = useState("");
  const [sede, setSede] = useState("");
  const [sedeAltro, setSedeAltro] = useState("");
  const [area, setArea] = useState("");
  const [areaAltro, setAreaAltro] = useState("");
  const [note, setNote] = useState("");
  const [data, setData] = useState<Date>(new Date());
  const [beni, setBene] = useState<Array<{
    categoria: Category;
    seriale: string;
    mt: string;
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
      categoria: "Notebook",
      seriale: "",
      mt: "",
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

  const addBene = () => {
    setBene([
      ...beni,
      {
        categoria: "Notebook",
        seriale: "",
        mt: "",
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

  const removeBene = (index: number) => {
    const newBene = [...beni];
    newBene.splice(index, 1);
    setBene(newBene);
  };

  const updateBene = (
    index: number,
    field: keyof (typeof beni)[0],
    value: string | "nuovo" | "vecchio"
  ) => {
    const newBene = [...beni];
    newBene[index] = { ...newBene[index], [field]: value };
    setBene(newBene);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const sedeValue = sede === "Altro" ? sedeAltro : sede;
    const areaValue = area === "Altro" ? areaAltro : area;
    onSubmit({
      numeroSequenziale,
      numeroRichiesta,
      nome,
      sede: sedeValue,
      area: areaValue,
      note,
      data,
      beni,
    });
    // Reset form
    setNumeroSequenziale("");
    setNumeroRichiesta("");
    setNome("");
    setSede("");
    setSedeAltro("");
    setArea("");
    setAreaAltro("");
    setNote("");
    setData(new Date());
    setBene([
      {
        categoria: "Notebook",
        seriale: "",
        mt: "",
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
    <form onSubmit={handleSubmit} className="space-y-6 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
      <h2 className="text-xl font-semibold mb-6 text-center text-gray-800 dark:text-white border-b pb-2">
        📝 Inserisci Nuova Assegnazione
      </h2>
      
      <div className="space-y-6">
        {/* Prima riga: Seq., N° Richiesta, Data */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="numeroSequenziale" className="text-red-600 dark:text-red-400 font-medium">
              Seq. *
            </Label>
            <Input
              id="numeroSequenziale"
              type="number"
              placeholder="001"
              value={numeroSequenziale}
              onChange={(e) => setNumeroSequenziale(e.target.value)}
              required
              className="h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="numeroRichiesta" className="text-red-600 dark:text-red-400 font-medium">
              N° Richiesta *
            </Label>
            <Input
              id="numeroRichiesta"
              placeholder="Inserisci numero richiesta"
              value={numeroRichiesta}
              onChange={(e) => setNumeroRichiesta(e.target.value)}
              required
              className="h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="data">Data</Label>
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
                  {data ? format(data, "PPP", { locale: it }) : "Seleziona"}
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

        {/* Seconda riga: Nome e Cognome */}
        <div className="space-y-2">
          <Label htmlFor="nome" className="text-red-600 dark:text-red-400 font-medium">
            Nome e Cognome *
          </Label>
          <Input
            id="nome"
            placeholder="Inserisci nome e cognome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
            className="h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 w-full"
          />
        </div>

        {/* Terza riga: Sede e Area */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="sede">Sede</Label>
            <select
              id="sede"
              className="w-full p-2 border rounded-md bg-white dark:bg-gray-700 text-sm h-10"
              value={sede}
              onChange={(e) => setSede(e.target.value)}
            >
              <option value="">Seleziona sede</option>
              <option value="Ragusa">Ragusa</option>
              <option value="Catania">Catania</option>
              <option value="Bari">Bari</option>
              <option value="Palermo">Palermo</option>
              <option value="Roma">Roma</option>
              <option value="Altro">Altro</option>
            </select>
            {sede === "Altro" && (
              <div className="mt-2 space-y-2">
                <Label htmlFor="sedeAltro">Specificare sede</Label>
                <Input
                  id="sedeAltro"
                  placeholder="Inserisci sede"
                  value={sedeAltro}
                  onChange={(e) => setSedeAltro(e.target.value)}
                  className="h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                />
              </div>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="area">Area</Label>
            <select
              id="area"
              className="w-full p-2 border rounded-md bg-white dark:bg-gray-700 text-sm h-10"
              value={area}
              onChange={(e) => setArea(e.target.value)}
            >
              <option value="">Seleziona area</option>
              <option value="Amministrazione">Amministrazione</option>
              <option value="Commerciale">Commerciale</option>
              <option value="Tecnica">Tecnica</option>
              <option value="Delivery">Delivery</option>
              <option value="Logistica">Logistica</option>
              <option value="Dev">Dev</option>
              <option value="Direzione">Direzione</option>
              <option value="Laboratorio">Laboratorio</option>
              <option value="Altro">Altro</option>
            </select>
            {area === "Altro" && (
              <div className="mt-2 space-y-2">
                <Label htmlFor="areaAltro">Specificare area</Label>
                <Input
                  id="areaAltro"
                  placeholder="Inserisci area"
                  value={areaAltro}
                  onChange={(e) => setAreaAltro(e.target.value)}
                  className="h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                />
              </div>
            )}
          </div>
        </div>

        {/* Ultima riga: Note */}
        <div className="space-y-2">
          <Label htmlFor="note">Note</Label>
          <Textarea
            id="note"
            placeholder="Inserisci note aggiuntive"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="min-h-[80px] bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 w-full"
          />
        </div>
      </div>

      <div className="border-t pt-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium text-gray-800 dark:text-white">
            📦 Beni Assegnati
          </h3>
          <Button
            type="button"
            onClick={addBene}
            variant="outline"
            size="sm"
            className="text-blue-600 hover:text-blue-800 hover:bg-blue-50 dark:text-blue-400 dark:hover:text-blue-300"
          >
            <Plus className="h-4 w-4 mr-2" />
            Aggiungi Bene
          </Button>
        </div>

        {beni.map((bene, index) => (
          <div
            key={index}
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
                  onClick={() => removeBene(index)}
                  className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor={`categoria-${index}`}>Categoria</Label>
                <select
                  id={`categoria-${index}`}
                  className="w-full p-2 border rounded-md bg-white dark:bg-gray-700 text-sm h-10"
                  value={bene.categoria}
                  onChange={(e) =>
                    updateBene(
                      index,
                      "categoria",
                      e.target.value as Category
                    )
                  }
                >
                  <option value="Notebook">Notebook</option>
                  <option value="Pc Fisso">Pc Fisso</option>
                  <option value="Monitor">Monitor</option>
                  <option value="Smartphone">Smartphone</option>
                  <option value="SIM">SIM</option>
                  <option value="Accessori">Accessori</option>
                  <option value="Altro">Altro</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor={`seriale-${index}`}>Seriale</Label>
                <Input
                  id={`seriale-${index}`}
                  placeholder="Inserisci seriale"
                  value={bene.seriale}
                  onChange={(e) =>
                    updateBene(index, "seriale", e.target.value)
                  }
                  className="h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor={`mt-${index}`}>M/T</Label>
                <Input
                  id={`mt-${index}`}
                  placeholder="Inserisci M/T"
                  value={bene.mt}
                  onChange={(e) =>
                    updateBene(index, "mt", e.target.value)
                  }
                  className="h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor={`modello-${index}`}>Modello</Label>
                <Input
                  id={`modello-${index}`}
                  placeholder="Inserisci modello"
                  value={bene.modello}
                  onChange={(e) =>
                    updateBene(index, "modello", e.target.value)
                  }
                  className="h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor={`stato-${index}`}>Stato</Label>
                <select
                  id={`stato-${index}`}
                  className="w-full p-2 border rounded-md bg-white dark:bg-gray-700 text-sm h-10"
                  value={bene.stato}
                  onChange={(e) =>
                    updateBene(index, "stato", e.target.value as "nuovo" | "vecchio")
                  }
                >
                  <option value="nuovo">Nuovo</option>
                  <option value="vecchio">Ref</option>
                </select>
              </div>

              {bene.categoria === "Smartphone" && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor={`imei1-${index}`}>IMEI 1</Label>
                    <Input
                      id={`imei1-${index}`}
                      placeholder="Inserisci IMEI 1"
                      value={bene.imei1}
                      onChange={(e) =>
                        updateBene(index, "imei1", e.target.value)
                      }
                      className="h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor={`imei2-${index}`}>IMEI 2</Label>
                    <Input
                      id={`imei2-${index}`}
                      placeholder="Inserisci IMEI 2"
                      value={bene.imei2}
                      onChange={(e) =>
                        updateBene(index, "imei2", e.target.value)
                      }
                      className="h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                    />
                  </div>
                </>
              )}

              {bene.categoria === "SIM" && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor={`numeroTelefono-${index}`}>Numero di Telefono</Label>
                    <Input
                      id={`numeroTelefono-${index}`}
                      placeholder="Inserisci numero di telefono"
                      value={bene.numeroTelefono}
                      onChange={(e) =>
                        updateBene(index, "numeroTelefono", e.target.value)
                      }
                      className="h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor={`operatore-${index}`}>Operatore</Label>
                    <Input
                      id={`operatore-${index}`}
                      placeholder="Inserisci operatore"
                      value={bene.operatore}
                      onChange={(e) =>
                        updateBene(index, "operatore", e.target.value)
                      }
                      className="h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor={`pin-${index}`}>PIN</Label>
                    <Input
                      id={`pin-${index}`}
                      placeholder="Inserisci PIN"
                      value={bene.pin}
                      onChange={(e) =>
                        updateBene(index, "pin", e.target.value)
                      }
                      className="h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor={`puk-${index}`}>PUK</Label>
                    <Input
                      id={`puk-${index}`}
                      placeholder="Inserisci PUK"
                      value={bene.puk}
                      onChange={(e) =>
                        updateBene(index, "puk", e.target.value)
                      }
                      className="h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor={`iccid-${index}`}>ICCID</Label>
                    <Input
                      id={`iccid-${index}`}
                      placeholder="Inserisci ICCID"
                      value={bene.iccid}
                      onChange={(e) =>
                        updateBene(index, "iccid", e.target.value)
                      }
                      className="h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor={`nmu-${index}`}>NMU</Label>
                    <Input
                      id={`nmu-${index}`}
                      placeholder="Inserisci NMU"
                      value={bene.nmu}
                      onChange={(e) =>
                        updateBene(index, "nmu", e.target.value)
                      }
                      className="h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                    />
                  </div>
                </>
              )}

              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor={`note-${index}`}>Note Bene</Label>
                <Textarea
                  id={`note-${index}`}
                  placeholder="Inserisci note per questo bene"
                  value={bene.note || ""}
                  onChange={(e) =>
                    updateBene(index, "note", e.target.value)
                  }
                  className="min-h-[80px] bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                />
              </div>

              {bene.stato === "vecchio" && (
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor={`provenienza-${index}`}>Ref</Label>
                  <Input
                    id={`provenienza-${index}`}
                    placeholder="Inserisci riferimento"
                    value={bene.provenienza || ""}
                    onChange={(e) =>
                      updateBene(index, "provenienza", e.target.value)
                    }
                    className="h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                  />
                </div>
              )}

              {(bene.categoria === "Notebook" || 
                bene.categoria === "Pc Fisso" || 
                bene.categoria === "Monitor" || 
                bene.categoria === "Accessori" || 
                bene.categoria === "Altro") && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor={`descrizione-${index}`}>Descrizione</Label>
                    <Input
                      id={`descrizione-${index}`}
                      placeholder="Inserisci descrizione"
                      value={bene.descrizione || ""}
                      onChange={(e) =>
                        updateBene(index, "descrizione", e.target.value)
                      }
                      className="h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                    />
                  </div>

                  {bene.categoria === "Monitor" && (
                    <>
                      <div className="space-y-2">
                        <Label htmlFor={`fornitore-${index}`}>Fornitore</Label>
                        <Input
                          id={`fornitore-${index}`}
                          placeholder="Inserisci fornitore"
                          value={bene.fornitore || ""}
                          onChange={(e) =>
                            updateBene(index, "fornitore", e.target.value)
                          }
                          className="h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor={`numeroFattura-${index}`}>Numero Fattura</Label>
                        <Input
                          id={`numeroFattura-${index}`}
                          placeholder="Inserisci numero fattura"
                          value={bene.numeroFattura || ""}
                          onChange={(e) =>
                            updateBene(index, "numeroFattura", e.target.value)
                          }
                          className="h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                        />
                      </div>
                    </>
                  )}
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center pt-4">
        <Button
          type="submit"
          className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-3 px-8 rounded-lg text-lg shadow-lg transform transition hover:scale-105 min-w-[200px]"
        >
          💾 Salva Assegnazione
        </Button>
      </div>
    </form>
  );
}