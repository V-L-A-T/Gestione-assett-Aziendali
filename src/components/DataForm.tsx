"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { it } from "date-fns/locale";
import { CalendarIcon, Plus, Trash2 } from "lucide-react";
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

interface DataFormProps {
  onSubmit: (data: FormData) => void;
}

export function DataForm({ onSubmit }: DataFormProps) {
  const [numeroRichiesta, setNumeroRichiesta] = useState("");
  const [nome, setNome] = useState("");
  const [sede, setSede] = useState("");
  const [area, setArea] = useState("");
  const [note, setNote] = useState("");
  const [data, setData] = useState<Date>(new Date());
  const [beni, setBene] = useState<Array<{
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
    fornitore?: string;
    numeroFattura?: string;
  }>>([
    {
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      numeroRichiesta,
      nome,
      sede,
      area,
      note,
      data,
      beni,
    });
    // Reset form
    setNumeroRichiesta("");
    setNome("");
    setSede("");
    setArea("");
    setNote("");
    setData(new Date());
    setBene([
      {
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

  const addBene = () => {
    setBene([
      ...beni,
      {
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

  const removeBene = (index: number) => {
    const newBene = [...beni];
    newBene.splice(index, 1);
    setBene(newBene);
  };

  const updateBene = (index: number, field: string, value: string) => {
    const newBene = [...beni];
    newBene[index] = { ...newBene[index], [field]: value };
    setBene(newBene);
  };

  return (
    <Card className="w-full bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200 dark:border-gray-700 shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-brand-700 dark:text-brand-400">
          📝 Nuova Assegnazione
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Informazioni principali */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="numeroRichiesta">Numero Richiesta</Label>
              <Input
                id="numeroRichiesta"
                value={numeroRichiesta}
                onChange={(e) => setNumeroRichiesta(e.target.value)}
                placeholder="Inserisci numero richiesta"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="nome">Nome</Label>
              <Input
                id="nome"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Inserisci nome"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sede">Sede</Label>
              <Input
                id="sede"
                value={sede}
                onChange={(e) => setSede(e.target.value)}
                placeholder="Inserisci sede"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="area">Area</Label>
              <Input
                id="area"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="Inserisci area"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="note">Note</Label>
            <Textarea
              id="note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Inserisci note aggiuntive"
              className="resize-none"
            />
          </div>

          <div className="space-y-2">
            <Label>Data</Label>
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
                  onSelect={(date) => date && setData(date)}
                  locale={it}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Beni */}
          <div className="border-t pt-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-brand-700 dark:text-brand-400">
                📦 Beni Assegnati
              </h3>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addBene}
                className="flex items-center gap-1"
              >
                <Plus className="h-4 w-4" />
                Aggiungi Bene
              </Button>
            </div>

            {beni.map((bene, index) => (
              <div
                key={index}
                className="p-4 mb-4 border rounded-lg space-y-4 bg-gray-50/50 dark:bg-gray-700/30"
              >
                <div className="flex justify-between items-center">
                  <h4 className="font-medium text-gray-700 dark:text-gray-300">
                    Bene {index + 1}
                  </h4>
                  {beni.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeBene(index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Categoria</Label>
                    <Select
                      value={bene.categoria}
                      onValueChange={(value) =>
                        updateBene(index, "categoria", value)
                      }
                    >
                      <SelectTrigger>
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

                  <div className="space-y-2">
                    <Label>Modello</Label>
                    <Input
                      value={bene.modello}
                      onChange={(e) =>
                        updateBene(index, "modello", e.target.value)
                      }
                      placeholder="Inserisci modello"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Seriale</Label>
                    <Input
                      value={bene.seriale}
                      onChange={(e) =>
                        updateBene(index, "seriale", e.target.value)
                      }
                      placeholder="Inserisci seriale"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Stato</Label>
                    <Select
                      value={bene.stato}
                      onValueChange={(value) =>
                        updateBene(index, "stato", value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="nuovo">Nuovo</SelectItem>
                        <SelectItem value="vecchio">Riassegnato</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {bene.categoria === "SIM" && (
                    <>
                      <div className="space-y-2">
                        <Label>Numero di Telefono</Label>
                        <Input
                          type="tel"
                          value={bene.numeroTelefono}
                          onChange={(e) =>
                            updateBene(index, "numeroTelefono", e.target.value)
                          }
                          placeholder="Inserisci numero di telefono"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Operatore</Label>
                        <Select
                          value={bene.operatore}
                          onValueChange={(value) =>
                            updateBene(index, "operatore", value)
                          }
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Seleziona operatore" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="TIM">TIM</SelectItem>
                            <SelectItem value="Vodafone">Vodafone</SelectItem>
                            <SelectItem value="Wind Tre">Wind Tre</SelectItem>
                            <SelectItem value="Iliad">Iliad</SelectItem>
                            <SelectItem value="Fastweb">Fastweb</SelectItem>
                            <SelectItem value="Other">Altro</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>PIN</Label>
                        <Input
                          type="text"
                          value={bene.pin}
                          onChange={(e) =>
                            updateBene(index, "pin", e.target.value)
                          }
                          placeholder="Inserisci PIN"
                          maxLength={4}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>PUK</Label>
                        <Input
                          type="text"
                          value={bene.puk}
                          onChange={(e) =>
                            updateBene(index, "puk", e.target.value)
                          }
                          placeholder="Inserisci PUK"
                          maxLength={8}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>ICCID</Label>
                        <Input
                          value={bene.iccid}
                          onChange={(e) =>
                            updateBene(index, "iccid", e.target.value)
                          }
                          placeholder="Inserisci ICCID"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>NMU</Label>
                        <Input
                          value={bene.nmu}
                          onChange={(e) =>
                            updateBene(index, "nmu", e.target.value)
                          }
                          placeholder="Inserisci NMU"
                        />
                      </div>
                    </>
                  )}

                  {bene.categoria === "Smartphone" && (
                    <div className="space-y-2 sm:col-span-2">
                      <Label>IMEI 1</Label>
                      <Input
                        value={bene.imei1}
                        onChange={(e) =>
                          updateBene(index, "imei1", e.target.value)
                        }
                        placeholder="Inserisci IMEI 1"
                      />
                    </div>
                  )}

                  {bene.categoria === "Smartphone" && (
                    <div className="space-y-2 sm:col-span-2">
                      <Label>IMEI 2 (opzionale)</Label>
                      <Input
                        value={bene.imei2}
                        onChange={(e) =>
                          updateBene(index, "imei2", e.target.value)
                        }
                        placeholder="Inserisci IMEI 2"
                      />
                    </div>
                  )}

                  {bene.categoria === "Monitor" && (
                    <>
                      <div className="space-y-2">
                        <Label>Fornitore</Label>
                        <Input
                          value={bene.fornitore}
                          onChange={(e) =>
                            updateBene(index, "fornitore", e.target.value)
                          }
                          placeholder="Inserisci fornitore"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Numero Fattura</Label>
                        <Input
                          value={bene.numeroFattura}
                          onChange={(e) =>
                            updateBene(index, "numeroFattura", e.target.value)
                          }
                          placeholder="Inserisci numero fattura"
                        />
                      </div>
                    </>
                  )}

                  <div className="space-y-2 sm:col-span-2">
                    <Label>Note</Label>
                    <Textarea
                      value={bene.note}
                      onChange={(e) =>
                        updateBene(index, "note", e.target.value)
                      }
                      placeholder="Inserisci note aggiuntive"
                      className="resize-none"
                    />
                  </div>

                  {bene.stato === "vecchio" && (
                    <div className="space-y-2 sm:col-span-2">
                      <Label>Provenienza</Label>
                      <Input
                        value={bene.provenienza}
                        onChange={(e) =>
                          updateBene(index, "provenienza", e.target.value)
                        }
                        placeholder="Inserisci provenienza"
                      />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-700 hover:to-brand-800 text-white font-semibold py-2 px-6 rounded-lg shadow"
          >
            <Plus className="h-4 w-4 mr-2" />
            Aggiungi Assegnazione
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}