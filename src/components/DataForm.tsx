"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trash2, PlusCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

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

  const handleBeneChange = (index: number, field: string, value: string) => {
    const newBene = [...beni];
    newBene[index] = { ...newBene[index], [field]: value };
    setBene(newBene);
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
    const newBene = beni.filter((_, i) => i !== index);
    setBene(newBene);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      beni: beni.map(bene => ({
        ...bene,
        stato: bene.stato as "nuovo" | "vecchio",
      })),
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
    <Card className="w-full bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200 dark:border-gray-700">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-gray-800 dark:text-white">
          📝 Nuova Assegnazione
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="numeroRichiesta" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Doc riferimento Prot/Fatt
              </label>
              <Input
                id="numeroRichiesta"
                name="numeroRichiesta"
                value={formData.numeroRichiesta}
                onChange={handleInputChange}
                placeholder="Inserisci numero documento"
                className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                required
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="nome" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Nome e Cognome
              </label>
              <Input
                id="nome"
                name="nome"
                value={formData.nome}
                onChange={handleInputChange}
                placeholder="Inserisci nome e cognome"
                className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                required
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="sede" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Sede
              </label>
              <Input
                id="sede"
                name="sede"
                value={formData.sede}
                onChange={handleInputChange}
                placeholder="Inserisci sede"
                className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="area" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Area
              </label>
              <Input
                id="area"
                name="area"
                value={formData.area}
                onChange={handleInputChange}
                placeholder="Inserisci area"
                className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="note" className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Note Generali
            </label>
            <Textarea
              id="note"
              name="note"
              value={formData.note}
              onChange={handleInputChange}
              placeholder="Eventuali note generali"
              className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 min-h-[60px]"
            />
          </div>

          <div className="border-t pt-4">
            <h3 className="text-md font-semibold mb-4 text-gray-800 dark:text-white flex items-center gap-2">
              <PlusCircle className="h-4 w-4 text-brand-600" />
              Beni da Assegnare
            </h3>

            {beni.map((bene, index) => (
              <div
                key={index}
                className="mb-6 p-4 border rounded-lg space-y-4 bg-gray-50 dark:bg-gray-700/50"
              >
                <div className="flex justify-between items-center">
                  <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Bene {index + 1}
                  </h4>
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

                <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Categoria
                    </label>
                    <Select
                      value={bene.categoria}
                      onValueChange={(value) =>
                        handleBeneChange(index, "categoria", value)
                      }
                    >
                      <SelectTrigger className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600">
                        <SelectValue placeholder="Seleziona categoria" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Notebook">Notebook</SelectItem>
                        <SelectItem value="Pc Fisso">Pc Fisso</SelectItem>
                        <SelectItem value="Monitor">Monitor</SelectItem>
                        <SelectItem value="Smartphone">Smartphone</SelectItem>
                        <SelectItem value="SIM">SIM</SelectItem>
                        <SelectItem value="Accessori">Accessori</SelectItem>
                        <SelectItem value="Altro">Altro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Stato
                    </label>
                    <Select
                      value={bene.stato}
                      onValueChange={(value) =>
                        handleBeneChange(index, "stato", value)
                      }
                    >
                      <SelectTrigger className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="nuovo">Nuovo</SelectItem>
                        <SelectItem value="vecchio">Riassegnato</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Modello
                    </label>
                    <Input
                      value={bene.modello}
                      onChange={(e) =>
                        handleBeneChange(index, "modello", e.target.value)
                      }
                      placeholder="Inserisci modello"
                      className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Seriale
                    </label>
                    <Input
                      value={bene.seriale}
                      onChange={(e) =>
                        handleBeneChange(index, "seriale", e.target.value)
                      }
                      placeholder="Inserisci seriale"
                      className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                    />
                  </div>

                  {bene.categoria === "Smartphone" && (
                    <>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Numero di Telefono
                        </label>
                        <Input
                          value={bene.numeroTelefono || ""}
                          onChange={(e) =>
                            handleBeneChange(
                              index,
                              "numeroTelefono",
                              e.target.value
                            )
                          }
                          placeholder="Inserisci numero di telefono"
                          className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          IMEI 1
                        </label>
                        <Input
                          value={bene.imei1 || ""}
                          onChange={(e) =>
                            handleBeneChange(index, "imei1", e.target.value)
                          }
                          placeholder="Inserisci IMEI 1"
                          className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          IMEI 2
                        </label>
                        <Input
                          value={bene.imei2 || ""}
                          onChange={(e) =>
                            handleBeneChange(index, "imei2", e.target.value)
                          }
                          placeholder="Inserisci IMEI 2"
                          className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                        />
                      </div>
                    </>
                  )}

                  {bene.categoria === "SIM" && (
                    <>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Numero di Telefono
                        </label>
                        <Input
                          value={bene.numeroTelefono || ""}
                          onChange={(e) =>
                            handleBeneChange(
                              index,
                              "numeroTelefono",
                              e.target.value
                            )
                          }
                          placeholder="Inserisci numero di telefono"
                          className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Operatore
                        </label>
                        <Input
                          value={bene.operatore || ""}
                          onChange={(e) =>
                            handleBeneChange(index, "operatore", e.target.value)
                          }
                          placeholder="Inserisci operatore"
                          className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          PIN
                        </label>
                        <Input
                          value={bene.pin || ""}
                          onChange={(e) =>
                            handleBeneChange(index, "pin", e.target.value)
                          }
                          placeholder="Inserisci PIN"
                          className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          PUK
                        </label>
                        <Input
                          value={bene.puk || ""}
                          onChange={(e) =>
                            handleBeneChange(index, "puk", e.target.value)
                          }
                          placeholder="Inserisci PUK"
                          className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          ICCID
                        </label>
                        <Input
                          value={bene.iccid || ""}
                          onChange={(e) =>
                            handleBeneChange(index, "iccid", e.target.value)
                          }
                          placeholder="Inserisci ICCID"
                          className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          NMU
                        </label>
                        <Input
                          value={bene.nmu || ""}
                          onChange={(e) =>
                            handleBeneChange(index, "nmu", e.target.value)
                          }
                          placeholder="Inserisci NMU"
                          className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                        />
                      </div>
                    </>
                  )}

                  {bene.categoria === "Monitor" && (
                    <>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Fornitore
                        </label>
                        <Input
                          value={bene.fornitore || ""}
                          onChange={(e) =>
                            handleBeneChange(index, "fornitore", e.target.value)
                          }
                          placeholder="Inserisci fornitore"
                          className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Numero Fattura
                        </label>
                        <Input
                          value={bene.numeroFattura || ""}
                          onChange={(e) =>
                            handleBeneChange(
                              index,
                              "numeroFattura",
                              e.target.value
                            )
                          }
                          placeholder="Inserisci numero fattura"
                          className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                        />
                      </div>
                    </>
                  )}

                  {bene.stato === "nuovo" && (
                    <>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Fornitore
                        </label>
                        <Input
                          value={bene.fornitore || ""}
                          onChange={(e) =>
                            handleBeneChange(index, "fornitore", e.target.value)
                          }
                          placeholder="Inserisci fornitore"
                          className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Numero Fattura
                        </label>
                        <Input
                          value={bene.numeroFattura || ""}
                          onChange={(e) =>
                            handleBeneChange(
                              index,
                              "numeroFattura",
                              e.target.value
                            )
                          }
                          placeholder="Inserisci numero fattura"
                          className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                        />
                      </div>
                    </>
                  )}

                  {bene.stato === "vecchio" && (
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Provenienza
                      </label>
                      <Input
                        value={bene.provenienza || ""}
                        onChange={(e) =>
                          handleBeneChange(index, "provenienza", e.target.value)
                        }
                        placeholder="Inserisci provenienza"
                        className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                      />
                    </div>
                  )}

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Descrizione
                    </label>
                    <Textarea
                      value={bene.descrizione || ""}
                      onChange={(e) =>
                        handleBeneChange(index, "descrizione", e.target.value)
                      }
                      placeholder="Eventuali descrizioni aggiuntive"
                      className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 min-h-[60px]"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Note
                    </label>
                    <Textarea
                      value={bene.note || ""}
                      onChange={(e) =>
                        handleBeneChange(index, "note", e.target.value)
                      }
                      placeholder="Eventuali note aggiuntive"
                      className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 min-h-[60px]"
                    />
                  </div>
                </div>
              </div>
            ))}

            <Button
              type="button"
              variant="outline"
              onClick={addBene}
              className="w-full border-dashed border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 hover:border-gray-400 dark:hover:border-gray-500"
            >
              <PlusCircle className="h-4 w-4 mr-2" />
              Aggiungi Altro Bene
            </Button>
          </div>

          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-700 hover:to-brand-800 text-white font-semibold py-3 px-6 rounded-lg shadow"
          >
            ✅ Conferma Assegnazione
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}