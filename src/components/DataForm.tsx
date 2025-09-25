"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trash2, Plus } from "lucide-react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { it } from "date-fns/locale";

const categories = [
  "Notebook",
  "Pc Fisso",
  "Monitor",
  "Smartphone",
  "SIM",
  "Accessori",
  "Altro",
];

const formSchema = z.object({
  numeroRichiesta: z.string().min(1, "Il numero di richiesta è obbligatorio"),
  nome: z.string().min(1, "Il nome è obbligatorio"),
  cognome: z.string().min(1, "Il cognome è obbligatorio"),
  sede: z.string().min(1, "La sede è obbligatoria"),
  sedeAltro: z.string().optional(),
  area: z.string().min(1, "L'area è obbligatoria"),
  areaAltro: z.string().optional(),
  note: z.string().optional(),
  data: z.date(),
  beni: z.array(
    z.object({
      categoria: z.string().min(1, "La categoria è obbligatoria"),
      seriale: z.string().min(1, "Il seriale è obbligatorio"),
      modello: z.string().min(1, "Il modello è obbligatorio"),
      stato: z.enum(["nuovo", "vecchio"]),
      ref: z.string().optional(),
      fornitore: z.string().optional(),
      numeroFattura: z.string().optional(),
      note: z.string().optional(),
      numeroTelefono: z.string().optional(),
      imei1: z.string().optional(),
      imei2: z.string().optional(),
      pin: z.string().optional(),
      puk: z.string().optional(),
      iccid: z.string().optional(),
      nmu: z.string().optional(),
      operatore: z.string().optional(),
      provenienza: z.string().optional(),
      descrizione: z.string().optional(),
    })
  ),
});

export type FormData = z.infer<typeof formSchema>;

interface DataFormProps {
  onSubmit: (data: FormData) => void;
}

export function DataForm({ onSubmit }: DataFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    watch,
    setValue,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      beni: [
        {
          categoria: "",
          seriale: "",
          modello: "",
          stato: "nuovo",
          ref: "",
          fornitore: "",
          numeroFattura: "",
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
        },
      ],
      data: new Date(),
    },
  });

  const beni = watch("beni") || [];
  const sede = watch("sede");
  const area = watch("area");

  const addBene = () => {
    const newBene: FormData["beni"][0] = {
      categoria: "",
      seriale: "",
      modello: "",
      stato: "nuovo",
      ref: "",
      fornitore: "",
      numeroFattura: "",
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
    };
    setValue("beni", [...beni, newBene]);
  };

  const removeBene = (index: number) => {
    const updated = beni.filter((_, i) => i !== index);
    setValue("beni", updated);
  };

  const updateBene = <K extends keyof (typeof beni)[0]>(
    index: number,
    field: K,
    value: (typeof beni)[0][K]
  ) => {
    const updated = beni.map((bene, i) => (i === index ? { ...bene, [field]: value } : bene));
    setValue("beni", updated);
  };

  const onSubmitForm = (data: FormData) => {
    onSubmit(data);
    reset({
      numeroRichiesta: "",
      nome: "",
      cognome: "",
      sede: "",
      area: "",
      note: "",
      data: new Date(),
      beni: [
        {
          categoria: "",
          seriale: "",
          modello: "",
          stato: "nuovo",
          ref: "",
          fornitore: "",
          numeroFattura: "",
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
        },
      ],
    });
  };

  return (
    <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border border-gray-200 dark:border-gray-700 shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-brand-700 dark:text-brand-300">
          📥 Nuova Assegnazione
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-6">
          {/* Campi principali */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Numero Richiesta *
              </label>
              <Input
                {...register("numeroRichiesta")}
                placeholder="Inserisci numero richiesta"
                className="mt-1 h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
              />
              {errors.numeroRichiesta && (
                <p className="mt-1 text-sm text-red-600">{errors.numeroRichiesta.message}</p>
              )}
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Nome *
              </label>
              <Input
                {...register("nome")}
                placeholder="Inserisci nome"
                className="mt-1 h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
              />
              {errors.nome && (
                <p className="mt-1 text-sm text-red-600">{errors.nome.message}</p>
              )}
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Cognome *
              </label>
              <Input
                {...register("cognome")}
                placeholder="Inserisci cognome"
                className="mt-1 h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
              />
              {errors.cognome && (
                <p className="mt-1 text-sm text-red-600">{errors.cognome.message}</p>
              )}
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Sede *
              </label>
              <Select
                value={sede}
                onValueChange={(value) => {
                  setValue("sede", value);
                  if (value !== "Altro") {
                    setValue("sedeAltro", "");
                  }
                }}
              >
                <SelectTrigger className="h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600">
                  <SelectValue placeholder="Seleziona sede" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Ragusa">Ragusa</SelectItem>
                  <SelectItem value="Catania">Catania</SelectItem>
                  <SelectItem value="Palermo">Palermo</SelectItem>
                  <SelectItem value="Bari">Bari</SelectItem>
                  <SelectItem value="Roma">Roma</SelectItem>
                  <SelectItem value="Altro">Altro</SelectItem>
                </SelectContent>
              </Select>
              {errors.sede && (
                <p className="mt-1 text-sm text-red-600">{errors.sede.message}</p>
              )}
              {sede === "Altro" && (
                <div className="mt-2">
                  <Input
                    {...register("sedeAltro")}
                    placeholder="Specificare sede"
                    className="h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                  />
                  {errors.sedeAltro && (
                    <p className="mt-1 text-sm text-red-600">La sede è obbligatoria</p>
                  )}
                </div>
              )}
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Area *
              </label>
              <Select
                value={area}
                onValueChange={(value) => {
                  setValue("area", value);
                  if (value !== "Altro") {
                    setValue("areaAltro", "");
                  }
                }}
              >
                <SelectTrigger className="h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600">
                  <SelectValue placeholder="Seleziona area" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Amministrazione">Amministrazione</SelectItem>
                  <SelectItem value="Direzione">Direzione</SelectItem>
                  <SelectItem value="Tecnica">Tecnica</SelectItem>
                  <SelectItem value="Commerciale">Commerciale</SelectItem>
                  <SelectItem value="Dev">Dev</SelectItem>
                  <SelectItem value="Laboratorio">Laboratorio</SelectItem>
                  <SelectItem value="Logistica">Logistica</SelectItem>
                  <SelectItem value="Altro">Altro</SelectItem>
                </SelectContent>
              </Select>
              {errors.area && (
                <p className="mt-1 text-sm text-red-600">{errors.area.message}</p>
              )}
              {area === "Altro" && (
                <div className="mt-2">
                  <Input
                    {...register("areaAltro")}
                    placeholder="Specificare area"
                    className="h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                  />
                  {errors.areaAltro && (
                    <p className="mt-1 text-sm text-red-600">L'area è obbligatoria</p>
                  )}
                </div>
              )}
            </div>
            <div className="sm:col-span-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Data *
              </label>
              <Input
                type="date"
                {...register("data", { valueAsDate: true })}
                className="mt-1 h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
              />
              {errors.data && (
                <p className="mt-1 text-sm text-red-600">La data è obbligatoria</p>
              )}
            </div>
            <div className="sm:col-span-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Note
              </label>
              <Textarea
                {...register("note")}
                placeholder="Eventuali note aggiuntive"
                className="mt-1 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
              />
            </div>
          </div>

          {/* Elenco beni */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white flex items-center gap-2">
              📦 Beni Assegnati
            </h3>
            {beni.map((bene, index) => (
              <div
                key={index}
                className="p-4 border rounded-lg space-y-4 bg-gray-50/50 dark:bg-gray-700/30 border-gray-200 dark:border-gray-600"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Categoria *
                    </label>
                    <Select
                      value={bene.categoria}
                      onValueChange={(value) => updateBene(index, "categoria", value)}
                    >
                      <SelectTrigger className="h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600">
                        <SelectValue placeholder="Seleziona categoria" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((cat) => (
                          <SelectItem key={cat} value={cat}>
                            {cat}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Modello *
                    </label>
                    <Input
                      value={bene.modello}
                      onChange={(e) => updateBene(index, "modello", e.target.value)}
                      placeholder="Inserisci modello"
                      className="mt-1 h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Seriale *
                    </label>
                    <Input
                      value={bene.seriale}
                      onChange={(e) => updateBene(index, "seriale", e.target.value)}
                      placeholder="Inserisci seriale"
                      className="mt-1 h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      M/T
                    </label>
                    <Input
                      value={bene.ref || ""}
                      onChange={(e) => updateBene(index, "ref", e.target.value)}
                      placeholder="Inserisci riferimento"
                      className="mt-1 h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Stato *
                    </label>
                    <Select
                      value={bene.stato}
                      onValueChange={(value) => updateBene(index, "stato", value as "nuovo" | "vecchio")}
                    >
                      <SelectTrigger className="h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600">
                        <SelectValue placeholder="Seleziona stato" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="nuovo">Nuovo</SelectItem>
                        <SelectItem value="vecchio">REF</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Campi condizionali per "Nuovo" */}
                  {bene.stato === "nuovo" && (
                    <div className="sm:col-span-2 space-y-4 p-3 bg-green-50 dark:bg-green-900/30 rounded-lg border border-green-200 dark:border-green-900/50">
                      <h4 className="font-medium text-green-700 dark:text-green-300">Dati Fornitura</h4>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            Fornitore
                          </label>
                          <Input
                            value={bene.fornitore || ""}
                            onChange={(e) => updateBene(index, "fornitore", e.target.value)}
                            placeholder="Inserisci fornitore"
                            className="mt-1 h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            N° Fattura
                          </label>
                          <Input
                            value={bene.numeroFattura || ""}
                            onChange={(e) => updateBene(index, "numeroFattura", e.target.value)}
                            placeholder="Inserisci numero fattura"
                            className="mt-1 h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Note bene */}
                  <div className="sm:col-span-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Note
                    </label>
                    <Textarea
                      value={bene.note || ""}
                      onChange={(e) => updateBene(index, "note", e.target.value)}
                      placeholder="Note aggiuntive per questo bene"
                      className="mt-1 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                    />
                  </div>
                </div>

                {/* Sezione dettagli per categoria */}
                {bene.categoria === "Smartphone" && (
                  <div className="space-y-4 p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg border border-blue-200 dark:border-blue-900/50">
                    <h4 className="font-medium text-blue-700 dark:text-blue-300 flex items-center gap-2">
                      📱 Dati Smartphone
                    </h4>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Numero di Telefono
                        </label>
                        <Input
                          value={bene.numeroTelefono || ""}
                          onChange={(e) => updateBene(index, "numeroTelefono", e.target.value)}
                          placeholder="Inserisci numero di telefono"
                          className="mt-1 h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          IMEI 1
                        </label>
                        <Input
                          value={bene.imei1 || ""}
                          onChange={(e) => updateBene(index, "imei1", e.target.value)}
                          placeholder="Inserisci IMEI 1"
                          className="mt-1 h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          IMEI 2
                        </label>
                        <Input
                          value={bene.imei2 || ""}
                          onChange={(e) => updateBene(index, "imei2", e.target.value)}
                          placeholder="Inserisci IMEI 2"
                          className="mt-1 h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {bene.categoria === "SIM" && (
                  <div className="space-y-4 p-3 bg-purple-50 dark:bg-purple-900/30 rounded-lg border border-purple-200 dark:border-purple-900/50">
                    <h4 className="font-medium text-purple-700 dark:text-purple-300 flex items-center gap-2">
                      📶 Dati SIM
                    </h4>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Numero di Telefono
                        </label>
                        <Input
                          value={bene.numeroTelefono || ""}
                          onChange={(e) => updateBene(index, "numeroTelefono", e.target.value)}
                          placeholder="Inserisci numero di telefono"
                          className="mt-1 h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Operatore
                        </label>
                        <Input
                          value={bene.operatore || ""}
                          onChange={(e) => updateBene(index, "operatore", e.target.value)}
                          placeholder="Inserisci operatore"
                          className="mt-1 h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          PIN
                        </label>
                        <Input
                          value={bene.pin || ""}
                          onChange={(e) => updateBene(index, "pin", e.target.value)}
                          placeholder="Inserisci PIN"
                          className="mt-1 h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          PUK
                        </label>
                        <Input
                          value={bene.puk || ""}
                          onChange={(e) => updateBene(index, "puk", e.target.value)}
                          placeholder="Inserisci PUK"
                          className="mt-1 h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          ICCID
                        </label>
                        <Input
                          value={bene.iccid || ""}
                          onChange={(e) => updateBene(index, "iccid", e.target.value)}
                          placeholder="Inserisci ICCID"
                          className="mt-1 h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          NMU
                        </label>
                        <Input
                          value={bene.nmu || ""}
                          onChange={(e) => updateBene(index, "nmu", e.target.value)}
                          placeholder="Inserisci NMU"
                          className="mt-1 h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {bene.categoria === "Monitor" && (
                  <div className="space-y-4 p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg border border-blue-200 dark:border-blue-900/50">
                    <h4 className="font-medium text-blue-700 dark:text-blue-300">Dati Fornitura</h4>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Fornitore
                        </label>
                        <Input
                          value={bene.fornitore || ""}
                          onChange={(e) => updateBene(index, "fornitore", e.target.value)}
                          placeholder="Inserisci fornitore"
                          className="mt-1 h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          N° Fattura
                        </label>
                        <Input
                          value={bene.numeroFattura || ""}
                          onChange={(e) => updateBene(index, "numeroFattura", e.target.value)}
                          placeholder="Inserisci numero fattura"
                          className="mt-1 h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {bene.stato === "vecchio" && (
                  <div className="space-y-4 p-3 bg-yellow-50 dark:bg-yellow-900/30 rounded-lg border border-yellow-200 dark:border-yellow-900/50">
                    <h4 className="font-medium text-yellow-700 dark:text-yellow-300">Dati Riassegnazione</h4>
                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Provenienza
                      </label>
                      <Input
                        value={bene.provenienza || ""}
                        onChange={(e) => updateBene(index, "provenienza", e.target.value)}
                        placeholder="Da chi proviene il bene"
                        className="mt-1 h-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"
                      />
                    </div>
                  </div>
                )}

                <div className="flex justify-end">
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    onClick={() => removeBene(index)}
                    className="flex items-center gap-1"
                  >
                    <Trash2 className="h-4 w-4" />
                    Rimuovi Bene
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <Button
            type="button"
            onClick={addBene}
            variant="outline"
            className="w-full sm:w-auto flex items-center gap-2 bg-blue-50 hover:bg-blue-100 text-blue-700 dark:text-blue-300 font-semibold"
          >
            <Plus className="h-4 w-4" />
            Aggiungi Altro Bene
          </Button>

          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-700 hover:to-brand-800 text-white font-semibold py-2 px-6 rounded-lg shadow"
          >
            ✅ Salva Assegnazione
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}