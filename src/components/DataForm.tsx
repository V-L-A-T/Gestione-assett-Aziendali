"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Trash2, Plus } from "lucide-react";
import { useState } from "react";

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
    dimensioni?: string;
    risoluzione?: string;
    tipoSchermo?: string;
    frequenzaAggiornamento?: string;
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
    dimensioni?: string;
    risoluzione?: string;
    tipoSchermo?: string;
    frequenzaAggiornamento?: string;
  }>>([
    {
      categoria: "Notebook",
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
      dimensioni: "",
      risoluzione: "",
      tipoSchermo: "",
      frequenzaAggiornamento: "",
    },
  ]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, data: new Date(e.target.value) }));
  };

  const addBene = () => {
    setBene([
      ...beni,
      {
        categoria: "Notebook",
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
        dimensioni: "",
        risoluzione: "",
        tipoSchermo: "",
        frequenzaAggiornamento: "",
      },
    ]);
  };

  const removeBene = (index: number) => {
    setBene(beni.filter((_, i) => i !== index));
  };

  const updateBene = (index: number, field: string, value: string) => {
    const updated = [...beni];
    updated[index] = { ...updated[index], [field]: value };
    setBene(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      beni,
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
        categoria: "Notebook",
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
        dimensioni: "",
        risoluzione: "",
        tipoSchermo: "",
        frequenzaAggiornamento: "",
      },
    ]);
  };

  return (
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
            required
            className="bg-white dark:bg-gray-700"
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
            required
            className="bg-white dark:bg-gray-700"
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
            className="bg-white dark:bg-gray-700"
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
            className="bg-white dark:bg-gray-700"
          />
        </div>
      </div>
      <div className="space-y-2">
        <label htmlFor="note" className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Note
        </label>
        <Textarea
          id="note"
          name="note"
          value={formData.note}
          onChange={handleInputChange}
          placeholder="Inserisci note aggiuntive"
          className="bg-white dark:bg-gray-700"
        />
      </div>
      <div className="space-y-2">
        <label htmlFor="data" className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Data
        </label>
        <Input
          id="data"
          type="date"
          value={formData.data.toISOString().split("T")[0]}
          onChange={handleDateChange}
          required
          className="bg-white dark:bg-gray-700"
        />
      </div>

      <div className="border-t pt-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Beni da Assegnare</h3>
          <Button type="button" onClick={addBene} variant="outline" size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Aggiungi Bene
          </Button>
        </div>

        {beni.map((bene, index) => (
          <div key={index} className="border rounded-lg p-4 mb-4 bg-white dark:bg-gray-700">
            <div className="flex justify-between items-center mb-4">
              <h4 className="font-medium text-gray-700 dark:text-gray-300">Bene {index + 1}</h4>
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

            <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Categoria</label>
                <Select
                  value={bene.categoria}
                  onValueChange={(value) => updateBene(index, "categoria", value)}
                >
                  <SelectTrigger className="bg-white dark:bg-gray-700">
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
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Modello</label>
                <Input
                  value={bene.modello}
                  onChange={(e) => updateBene(index, "modello", e.target.value)}
                  placeholder="Inserisci modello"
                  className="bg-white dark:bg-gray-700"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Seriale</label>
                <Input
                  value={bene.seriale}
                  onChange={(e) => updateBene(index, "seriale", e.target.value)}
                  placeholder="Inserisci seriale"
                  className="bg-white dark:bg-gray-700"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Stato</label>
                <Select
                  value={bene.stato}
                  onValueChange={(value) => updateBene(index, "stato", value as "nuovo" | "vecchio")}
                >
                  <SelectTrigger className="bg-white dark:bg-gray-700">
                    <SelectValue placeholder="Seleziona stato" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="nuovo">Nuovo</SelectItem>
                    <SelectItem value="vecchio">Riassegnato</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {bene.categoria === "Monitor" && (
              <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg border border-blue-100 dark:border-blue-900/50">
                <h5 className="font-medium text-blue-700 dark:text-blue-300 mb-3">Specifiche Monitor</h5>
                <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Dimensioni</label>
                    <Input
                      value={bene.dimensioni}
                      onChange={(e) => updateBene(index, "dimensioni", e.target.value)}
                      placeholder="Es. 27 pollici"
                      className="bg-white dark:bg-gray-700"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Risoluzione</label>
                    <Input
                      value={bene.risoluzione}
                      onChange={(e) => updateBene(index, "risoluzione", e.target.value)}
                      placeholder="Es. 2560x1440"
                      className="bg-white dark:bg-gray-700"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Tipo Schermo</label>
                    <Input
                      value={bene.tipoSchermo}
                      onChange={(e) => updateBene(index, "tipoSchermo", e.target.value)}
                      placeholder="Es. IPS, TN, VA"
                      className="bg-white dark:bg-gray-700"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Frequenza Aggiornamento</label>
                    <Input
                      value={bene.frequenzaAggiornamento}
                      onChange={(e) => updateBene(index, "frequenzaAggiornamento", e.target.value)}
                      placeholder="Es. 60Hz, 144Hz"
                      className="bg-white dark:bg-gray-700"
                    />
                  </div>
                </div>
              </div>
            )}

            {bene.categoria === "SIM" && (
              <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg border border-blue-100 dark:border-blue-900/50">
                <h5 className="font-medium text-blue-700 dark:text-blue-300 mb-3">Dati SIM</h5>
                <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Numero di Telefono</label>
                    <Input
                      value={bene.numeroTelefono}
                      onChange={(e) => updateBene(index, "numeroTelefono", e.target.value)}
                      placeholder="Inserisci numero di telefono"
                      className="bg-white dark:bg-gray-700"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Operatore</label>
                    <Input
                      value={bene.operatore}
                      onChange={(e) => updateBene(index, "operatore", e.target.value)}
                      placeholder="Inserisci operatore"
                      className="bg-white dark:bg-gray-700"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">PIN</label>
                    <Input
                      value={bene.pin}
                      onChange={(e) => updateBene(index, "pin", e.target.value)}
                      placeholder="Inserisci PIN"
                      className="bg-white dark:bg-gray-700"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">PUK</label>
                    <Input
                      value={bene.puk}
                      onChange={(e) => updateBene(index, "puk", e.target.value)}
                      placeholder="Inserisci PUK"
                      className="bg-white dark:bg-gray-700"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">ICCID</label>
                    <Input
                      value={bene.iccid}
                      onChange={(e) => updateBene(index, "iccid", e.target.value)}
                      placeholder="Inserisci ICCID"
                      className="bg-white dark:bg-gray-700"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">NMU</label>
                    <Input
                      value={bene.nmu}
                      onChange={(e) => updateBene(index, "nmu", e.target.value)}
                      placeholder="Inserisci NMU"
                      className="bg-white dark:bg-gray-700"
                    />
                  </div>
                </div>
              </div>
            )}

            {bene.categoria === "Smartphone" && (
              <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/30 rounded-lg border border-green-100 dark:border-green-900/50">
                <h5 className="font-medium text-green-700 dark:text-green-300 mb-3">Dati Smartphone</h5>
                <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">IMEI 1</label>
                    <Input
                      value={bene.imei1}
                      onChange={(e) => updateBene(index, "imei1", e.target.value)}
                      placeholder="Inserisci IMEI 1"
                      className="bg-white dark:bg-gray-700"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">IMEI 2</label>
                    <Input
                      value={bene.imei2}
                      onChange={(e) => updateBene(index, "imei2", e.target.value)}
                      placeholder="Inserisci IMEI 2"
                      className="bg-white dark:bg-gray-700"
                    />
                  </div>
                </div>
              </div>
            )}

            {bene.stato === "nuovo" && (
              <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/30 rounded-lg border border-green-100 dark:border-green-900/50">
                <h5 className="font-medium text-green-700 dark:text-green-300 mb-3">Dati Fornitura</h5>
                <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Fornitore</label>
                    <Input
                      value={bene.fornitore}
                      onChange={(e) => updateBene(index, "fornitore", e.target.value)}
                      placeholder="Inserisci fornitore"
                      className="bg-white dark:bg-gray-700"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Numero Fattura</label>
                    <Input
                      value={bene.numeroFattura}
                      onChange={(e) => updateBene(index, "numeroFattura", e.target.value)}
                      placeholder="Inserisci numero fattura"
                      className="bg-white dark:bg-gray-700"
                    />
                  </div>
                </div>
              </div>
            )}

            {bene.stato === "vecchio" && (
              <div className="mt-4 p-4 bg-yellow-50 dark:bg-yellow-900/30 rounded-lg border border-yellow-100 dark:border-yellow-900/50">
                <h5 className="font-medium text-yellow-700 dark:text-yellow-300 mb-3">Dati Provenienza</h5>
                <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Provenienza</label>
                    <Input
                      value={bene.provenienza}
                      onChange={(e) => updateBene(index, "provenienza", e.target.value)}
                      placeholder="Inserisci provenienza"
                      className="bg-white dark:bg-gray-700"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Descrizione</label>
                    <Input
                      value={bene.descrizione}
                      onChange={(e) => updateBene(index, "descrizione", e.target.value)}
                      placeholder="Inserisci descrizione"
                      className="bg-white dark:bg-gray-700"
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="mt-4">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Note</label>
              <Textarea
                value={bene.note}
                onChange={(e) => updateBene(index, "note", e.target.value)}
                placeholder="Inserisci note aggiuntive"
                className="bg-white dark:bg-gray-700 mt-1"
              />
            </div>
          </div>
        ))}
      </div>

      <Button type="submit" className="w-full bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3 text-base rounded-lg transition-colors duration-200">
        Aggiungi Assegnazione
      </Button>
    </form>
  );
}