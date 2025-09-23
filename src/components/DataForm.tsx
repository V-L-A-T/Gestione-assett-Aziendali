"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trash2, Plus, CalendarIcon, Tag, FileText, Phone, Fingerprint, Key, Lock } from "lucide-react";
import { format } from "date-fns";
import { it } from "date-fns/locale";
import { useState } from "react";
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
  const [formData, setFormData] = useState<FormData>({
    numeroRichiesta: "",
    nome: "",
    sede: "",
    area: "",
    note: "",
    data: new Date(),
    beni: [
      {
        categoria: "Notebook",
        seriale: "",
        modello: "",
        stato: "nuovo",
      },
    ],
  });

  const [openCalendarIndex, setOpenCalendarIndex] = useState<number | null>(null);

  const addBenefit = () => {
    setFormData({
      ...formData,
      beni: [
        ...formData.beni,
        {
          categoria: "Notebook",
          seriale: "",
          modello: "",
          stato: "nuovo",
        },
      ],
    });
  };

  const removeBenefit = (index: number) => {
    const newBenefits = [...formData.beni];
    newBenefits.splice(index, 1);
    setFormData({ ...formData, beni: newBenefits });
  };

  const updateBenefit = (
    index: number,
    field: string,
    value: string | "nuovo" | "vecchio"
  ) => {
    const newBenefits = [...formData.beni];
    newBenefits[index] = { ...newBenefits[index], [field]: value };
    setFormData({ ...formData, beni: newBenefits });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({
      ...formData,
      beni: [
        {
          categoria: "Notebook",
          seriale: "",
          modello: "",
          stato: "nuovo",
        },
      ],
    });
  };

  return (
    <Card className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-gray-800 dark:text-white flex items-center gap-2">
          <Tag className="h-4 w-4 text-brand-600" />
          Nuova Assegnazione
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Numero Richiesta
              </label>
              <Input
                required
                value={formData.numeroRichiesta}
                onChange={(e) =>
                  setFormData({ ...formData, numeroRichiesta: e.target.value })
                }
                className="mt-1 h-10 bg-white dark:bg-gray-700"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Nome
              </label>
              <Input
                required
                value={formData.nome}
                onChange={(e) =>
                  setFormData({ ...formData, nome: e.target.value })
                }
                className="mt-1 h-10 bg-white dark:bg-gray-700"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Sede
              </label>
              <Input
                value={formData.sede}
                onChange={(e) =>
                  setFormData({ ...formData, sede: e.target.value })
                }
                className="mt-1 h-10 bg-white dark:bg-gray-700"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Area
              </label>
              <Input
                value={formData.area}
                onChange={(e) =>
                  setFormData({ ...formData, area: e.target.value })
                }
                className="mt-1 h-10 bg-white dark:bg-gray-700"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Note
            </label>
            <Textarea
              value={formData.note}
              onChange={(e) =>
                setFormData({ ...formData, note: e.target.value })
              }
              className="mt-1 bg-white dark:bg-gray-700"
              rows={2}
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
                  {formData.data
                    ? format(formData.data, "PPP", { locale: it })
                    : "Seleziona data"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={formData.data}
                  onSelect={(date) =>
                    setFormData({ ...formData, data: date || new Date() })
                  }
                  locale={it}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          <div className="border-t pt-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-md font-semibold text-gray-800 dark:text-white">
                Beni Assegnati
              </h3>
              <Button
                type="button"
                onClick={addBenefit}
                variant="outline"
                size="sm"
                className="text-brand-600 border-brand-200 hover:bg-brand-50 dark:border-brand-900 dark:text-brand-300"
              >
                <Plus className="h-4 w-4 mr-2" />
                Aggiungi Bene
              </Button>
            </div>

            {formData.beni.map((bene, index) => (
              <div
                key={index}
                className="mb-6 p-4 border rounded-lg bg-gray-50 dark:bg-gray-700/50"
              >
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-medium text-gray-800 dark:text-white">
                    Bene {index + 1}
                  </h4>
                  {formData.beni.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeBenefit(index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Categoria
                    </label>
                    <select
                      required
                      value={bene.categoria}
                      onChange={(e) =>
                        updateBenefit(index, "categoria", e.target.value)
                      }
                      className="w-full p-2 border rounded-md bg-white dark:bg-gray-700 text-sm h-10 mt-1"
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

                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Stato
                    </label>
                    <select
                      required
                      value={bene.stato}
                      onChange={(e) =>
                        updateBenefit(index, "stato", e.target.value)
                      }
                      className="w-full p-2 border rounded-md bg-white dark:bg-gray-700 text-sm h-10 mt-1"
                    >
                      <option value="nuovo">Nuovo</option>
                      <option value="vecchio">Riassegnato</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Modello
                    </label>
                    <Input
                      required
                      value={bene.modello}
                      onChange={(e) =>
                        updateBenefit(index, "modello", e.target.value)
                      }
                      className="mt-1 h-10 bg-white dark:bg-gray-700"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Seriale
                    </label>
                    <Input
                      required
                      value={bene.seriale}
                      onChange={(e) =>
                        updateBenefit(index, "seriale", e.target.value)
                      }
                      className="mt-1 h-10 bg-white dark:bg-gray-700"
                    />
                  </div>

                  {bene.categoria === "Smartphone" && (
                    <div className="sm:col-span-2 space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Numero di Telefono
                        </label>
                        <div className="flex gap-2 mt-1">
                          <Input
                            type="tel"
                            value={bene.numeroTelefono || ""}
                            onChange={(e) =>
                              updateBenefit(
                                index,
                                "numeroTelefono",
                                e.target.value
                              )
                            }
                            placeholder="Inserisci numero di telefono"
                            className="h-10 bg-white dark:bg-gray-700"
                          />
                        </div>
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            IMEI 1
                          </label>
                          <Input
                            value={bene.imei1 || ""}
                            onChange={(e) =>
                              updateBenefit(index, "imei1", e.target.value)
                            }
                            className="mt-1 h-10 bg-white dark:bg-gray-700"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            IMEI 2
                          </label>
                          <Input
                            value={bene.imei2 || ""}
                            onChange={(e) =>
                              updateBenefit(index, "imei2", e.target.value)
                            }
                            className="mt-1 h-10 bg-white dark:bg-gray-700"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {bene.categoria === "SIM" && (
                    <div className="sm:col-span-2 space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Numero di Telefono
                        </label>
                        <div className="flex gap-2 mt-1">
                          <Input
                            type="tel"
                            value={bene.numeroTelefono || ""}
                            onChange={(e) =>
                              updateBenefit(
                                index,
                                "numeroTelefono",
                                e.target.value
                              )
                            }
                            placeholder="Inserisci numero di telefono"
                            className="h-10 bg-white dark:bg-gray-700"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Operatore
                        </label>
                        <select
                          value={bene.operatore || ""}
                          onChange={(e) =>
                            updateBenefit(index, "operatore", e.target.value)
                          }
                          className="w-full p-2 border rounded-md bg-white dark:bg-gray-700 text-sm h-10 mt-1"
                        >
                          <option value="">Seleziona operatore</option>
                          <option value="TIM">TIM</option>
                          <option value="Vodafone">Vodafone</option>
                          <option value="Wind Tre">Wind Tre</option>
                          <option value="Iliad">Iliad</option>
                          <option value="Fastweb">Fastweb</option>
                          <option value="PosteMobile">PosteMobile</option>
                          <option value="Other">Altro</option>
                        </select>
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            PIN
                          </label>
                          <Input
                            type="password"
                            value={bene.pin || ""}
                            onChange={(e) =>
                              updateBenefit(index, "pin", e.target.value)
                            }
                            placeholder="Inserisci PIN"
                            className="mt-1 h-10 bg-white dark:bg-gray-700"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            PUK
                          </label>
                          <Input
                            type="password"
                            value={bene.puk || ""}
                            onChange={(e) =>
                              updateBenefit(index, "puk", e.target.value)
                            }
                            placeholder="Inserisci PUK"
                            className="mt-1 h-10 bg-white dark:bg-gray-700"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          ICCID
                        </label>
                        <Input
                          value={bene.iccid || ""}
                          onChange={(e) =>
                            updateBenefit(index, "iccid", e.target.value)
                          }
                          placeholder="Inserisci ICCID"
                          className="mt-1 h-10 bg-white dark:bg-gray-700"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          NMU
                        </label>
                        <Input
                          value={bene.nmu || ""}
                          onChange={(e) =>
                            updateBenefit(index, "nmu", e.target.value)
                          }
                          placeholder="Inserisci NMU"
                          className="mt-1 h-10 bg-white dark:bg-gray-700"
                        />
                      </div>
                    </div>
                  )}

                  {bene.stato === "nuovo" && (
                    <div className="sm:col-span-2 space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Fornitore
                        </label>
                        <Input
                          value={bene.fornitore || ""}
                          onChange={(e) =>
                            updateBenefit(index, "fornitore", e.target.value)
                          }
                          placeholder="Inserisci fornitore"
                          className="mt-1 h-10 bg-white dark:bg-gray-700"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Numero Fattura
                        </label>
                        <Input
                          value={bene.numeroFattura || ""}
                          onChange={(e) =>
                            updateBenefit(
                              index,
                              "numeroFattura",
                              e.target.value
                            )
                          }
                          placeholder="Inserisci numero fattura"
                          className="mt-1 h-10 bg-white dark:bg-gray-700"
                        />
                      </div>
                    </div>
                  )}

                  {bene.stato === "vecchio" && (
                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Provenienza
                      </label>
                      <Input
                        value={bene.provenienza || ""}
                        onChange={(e) =>
                          updateBenefit(index, "provenienza", e.target.value)
                        }
                        placeholder="Inserisci provenienza"
                        className="mt-1 h-10 bg-white dark:bg-gray-700"
                      />
                    </div>
                  )}

                  <div className="sm:col-span-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Note
                    </label>
                    <Textarea
                      value={bene.note || ""}
                      onChange={(e) =>
                        updateBenefit(index, "note", e.target.value)
                      }
                      className="mt-1 bg-white dark:bg-gray-700"
                      rows={2}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Button
            type="submit"
            className="w-full bg-brand-600 hover:bg-brand-700 text-white font-semibold py-2 px-4 rounded-lg"
          >
            Salva Assegnazione
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}