import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Trash2 } from "lucide-react";
import { format } from "date-fns";
import { it } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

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
    refRiassegnazione?: string;
    descrizione?: string;
    fornitore?: string;
    numeroFattura?: string;
  }>;
};

type DataFormProps = {
  onSubmit: (data: FormData) => void;
};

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
    refRiassegnazione?: string;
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
      refRiassegnazione: "",
      descrizione: "",
      fornitore: "",
      numeroFattura: ""
    },
  ]);
  const { toast } = useToast();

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
        refRiassegnazione: "",
        descrizione: "",
        fornitore: "",
        numeroFattura: ""
      },
    ]);
  };

  const updateBene = (index: number, field: string, value: string) => {
    const newBene = [...beni];
    newBene[index] = { ...newBene[index], [field]: value };
    setBene(newBene);
  };

  const removeBene = (index: number) => {
    if (beni.length === 1) {
      toast({
        title: "Attenzione",
        description: "Devi avere almeno un bene.",
        variant: "destructive",
      });
      return;
    }
    const newBene = beni.filter((_, i) => i !== index);
    setBene(newBene);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validazione dei campi obbligatori
    if (!numeroRichiesta || !nome || !data) {
      toast({
        title: "Errore",
        description: "Per favore compila tutti i campi obbligatori.",
        variant: "destructive",
      });
      return;
    }

    // Validazione dei beni
    for (const bene of beni) {
      if (!bene.categoria || !bene.seriale || !bene.modello) {
        toast({
          title: "Errore",
          description: "Ogni bene deve avere categoria, seriale e modello.",
          variant: "destructive",
        });
        return;
      }
    }

    const formData = {
      numeroRichiesta,
      nome,
      sede,
      area,
      note,
      data,
      beni: beni.map(bene => ({
        ...bene,
        stato: bene.stato as "nuovo" | "vecchio",
      })),
    };

    onSubmit(formData);
    
    // Reset del form
    setNumeroRichiesta("");
    setNome("");
    setSede("");
    setArea("");
    setNote("");
    setData(new Date());
    setBene([{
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
      refRiassegnazione: "",
      descrizione: "",
      fornitore: "",
      numeroFattura: ""
    }]);
    
    toast({
      title: "Successo",
      description: "Assegnazione inserita con successo.",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
      <h2 className="text-2xl font-semibold mb-6 text-center text-brand-700 dark:text-brand-400 border-b pb-2">
        📝 Nuova Assegnazione
      </h2>
      
      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="numeroRichiesta">Numero Richiesta *</Label>
          <Input
            id="numeroRichiesta"
            value={numeroRichiesta}
            onChange={(e) => setNumeroRichiesta(e.target.value)}
            placeholder="Inserisci numero richiesta"
            required
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="nome">Nome *</Label>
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
        
        <div className="space-y-2">
          <Label htmlFor="data">Data *</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start font-normal",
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
                initialFocus
                locale={it}
              />
            </PopoverContent>
          </Popover>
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

      <div className="border-t pt-6">
        <h3 className="text-xl font-semibold mb-4 text-brand-700 dark:text-brand-400 flex items-center gap-2">
          📦 Beni Assegnati
        </h3>
        
        {beni.map((bene, index) => (
          <div key={index} className="mb-6 p-4 border rounded-lg bg-gray-50 dark:bg-gray-700/50 relative">
            {beni.length > 1 && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-2 top-2 text-gray-500 hover:text-red-600"
                onClick={() => removeBene(index)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
            
            <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor={`categoria-${index}`}>Categoria *</Label>
                <Select
                  value={bene.categoria}
                  onValueChange={(value) => updateBene(index, "categoria", value)}
                >
                  <SelectTrigger id={`categoria-${index}`}>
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
                <Label htmlFor={`seriale-${index}`}>Seriale *</Label>
                <Input
                  id={`seriale-${index}`}
                  value={bene.seriale}
                  onChange={(e) => updateBene(index, "seriale", e.target.value)}
                  placeholder="Inserisci seriale"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor={`modello-${index}`}>Modello *</Label>
                <Input
                  id={`modello-${index}`}
                  value={bene.modello}
                  onChange={(e) => updateBene(index, "modello", e.target.value)}
                  placeholder="Inserisci modello"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor={`stato-${index}`}>Stato</Label>
                <Select
                  value={bene.stato}
                  onValueChange={(value) => updateBene(index, "stato", value)}
                >
                  <SelectTrigger id={`stato-${index}`}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="nuovo">Nuovo</SelectItem>
                    <SelectItem value="vecchio">REF</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              {bene.categoria === "SIM" && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor={`numeroTelefono-${index}`}>Numero di Telefono</Label>
                    <Input
                      id={`numeroTelefono-${index}`}
                      value={bene.numeroTelefono}
                      onChange={(e) => updateBene(index, "numeroTelefono", e.target.value)}
                      placeholder="Inserisci numero di telefono"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor={`operatore-${index}`}>Operatore</Label>
                    <Input
                      id={`operatore-${index}`}
                      value={bene.operatore}
                      onChange={(e) => updateBene(index, "operatore", e.target.value)}
                      placeholder="Inserisci operatore"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor={`pin-${index}`}>PIN</Label>
                    <Input
                      id={`pin-${index}`}
                      value={bene.pin}
                      onChange={(e) => updateBene(index, "pin", e.target.value)}
                      placeholder="Inserisci PIN"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor={`puk-${index}`}>PUK</Label>
                    <Input
                      id={`puk-${index}`}
                      value={bene.puk}
                      onChange={(e) => updateBene(index, "puk", e.target.value)}
                      placeholder="Inserisci PUK"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor={`iccid-${index}`}>ICCID</Label>
                    <Input
                      id={`iccid-${index}`}
                      value={bene.iccid}
                      onChange={(e) => updateBene(index, "iccid", e.target.value)}
                      placeholder="Inserisci ICCID"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor={`nmu-${index}`}>NMU</Label>
                    <Input
                      id={`nmu-${index}`}
                      value={bene.nmu}
                      onChange={(e) => updateBene(index, "nmu", e.target.value)}
                      placeholder="Inserisci NMU"
                    />
                  </div>
                </>
              )}
              
              {bene.categoria === "Smartphone" && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor={`imei1-${index}`}>IMEI 1</Label>
                    <Input
                      id={`imei1-${index}`}
                      value={bene.imei1}
                      onChange={(e) => updateBene(index, "imei1", e.target.value)}
                      placeholder="Inserisci IMEI 1"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor={`imei2-${index}`}>IMEI 2</Label>
                    <Input
                      id={`imei2-${index}`}
                      value={bene.imei2}
                      onChange={(e) => updateBene(index, "imei2", e.target.value)}
                      placeholder="Inserisci IMEI 2"
                    />
                  </div>
                </>
              )}
              
              {bene.categoria === "Monitor" && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor={`fornitore-${index}`}>Fornitore</Label>
                    <Input
                      id={`fornitore-${index}`}
                      value={bene.fornitore}
                      onChange={(e) => updateBene(index, "fornitore", e.target.value)}
                      placeholder="Inserisci fornitore"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor={`numeroFattura-${index}`}>Numero Fattura</Label>
                    <Input
                      id={`numeroFattura-${index}`}
                      value={bene.numeroFattura}
                      onChange={(e) => updateBene(index, "numeroFattura", e.target.value)}
                      placeholder="Inserisci numero fattura"
                    />
                  </div>
                </>
              )}
              
              <div className="space-y-2">
                <Label htmlFor={`refRiassegnazione-${index}`}>REF</Label>
                <Input
                  id={`refRiassegnazione-${index}`}
                  value={bene.refRiassegnazione}
                  onChange={(e) => updateBene(index, "refRiassegnazione", e.target.value)}
                  placeholder="Inserisci REF"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor={`descrizione-${index}`}>Descrizione</Label>
                <Textarea
                  id={`descrizione-${index}`}
                  value={bene.descrizione}
                  onChange={(e) => updateBene(index, "descrizione", e.target.value)}
                  placeholder="Inserisci descrizione"
                  className="resize-none"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor={`noteBene-${index}`}>Note</Label>
                <Textarea
                  id={`noteBene-${index}`}
                  value={bene.note}
                  onChange={(e) => updateBene(index, "note", e.target.value)}
                  placeholder="Inserisci note aggiuntive"
                  className="resize-none"
                />
              </div>
            </div>
          </div>
        ))}
        
        <Button
          type="button"
          variant="outline"
          onClick={addBene}
          className="w-full border-dashed"
        >
          + Aggiungi Altro Bene
        </Button>
      </div>
      
      <Button type="submit" className="w-full bg-brand-600 hover:bg-brand-700 text-white font-semibold py-6 text-lg">
        ✅ Salva Assegnazione
      </Button>
    </form>
  );
}