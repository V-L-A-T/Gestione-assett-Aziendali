"use client";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { it } from "date-fns/locale";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Plus, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { toast } from "sonner";

const beneSchema = z.object({
  categoria: z.string().min(1, "Seleziona una categoria"),
  seriale: z.string().min(1, "Obbligatorio").max(24, "Max 24 caratteri"),
  modello: z.string().min(1, "Obbligatorio").max(100, "Max 100 caratteri"),
  stato: z.enum(["nuovo", "vecchio"], {
    errorMap: () => ({ message: "Seleziona lo stato" }),
  }),
  note: z.string().max(600, "Max 600 caratteri").optional(),
  numeroTelefono: z.string().optional().refine((val) => !val || /^\d{10,13}$/.test(val), {
    message: "Inserisci un numero di telefono valido (10-13 cifre)",
  }),
  imei1: z.string().optional().refine((val) => !val || /^\d{15}$/.test(val), {
    message: "IMEI deve essere composto da 15 cifre",
  }),
  imei2: z.string().optional().refine((val) => !val || /^\d{15}$/.test(val), {
    message: "IMEI deve essere composto da 15 cifre",
  }),
  pin: z.string().optional(),
  puk: z.string().optional(),
  iccid: z.string().optional(),
  nmu: z.string().optional(),
  operatore: z.string().optional(),
  provenienza: z.string().optional(),
  descrizione: z.string().optional(),
});

const formSchema = z.object({
  numeroRichiesta: z.string().min(1, "Obbligatorio").max(6, "Max 6 caratteri"),
  nome: z.string().min(1, "Obbligatorio").max(40, "Max 40 caratteri"),
  data: z.date({
    required_error: "La data è obbligatoria",
  }),
  beni: z.array(beneSchema).min(1, "Aggiungi almeno un bene alla richiesta"),
});

export type FormData = z.infer<typeof formSchema>;

interface DataFormProps {
  onSubmit: (data: FormData) => void;
}

export function DataForm({ onSubmit }: DataFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      numeroRichiesta: "",
      nome: "",
      data: undefined,
      beni: [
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
        },
      ],
    },
  });

  const beni = form.watch("beni");

  const addBene = () => {
    const newBeni = [...beni, { 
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
    } satisfies z.infer<typeof beneSchema>];
    form.setValue("beni", newBeni);
  };

  const removeBene = (index: number) => {
    const newBeni = beni.filter((_, i) => i !== index);
    form.setValue("beni", newBeni);
  };

  const handleSubmit = async (data: FormData) => {
    try {
      setIsSubmitting(true);
      
      console.log("Form valido, dati:", data);
      onSubmit(data);
      form.reset({
        numeroRichiesta: "",
        nome: "",
        data: undefined,
        beni: [{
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
        }],
      });
      toast.success("✅ Richiesta aggiunta!");
    } catch (error) {
      console.error("Errore nel submit:", error);
      toast.error("❌ Errore nell'aggiunta della richiesta");
    } finally {
      setIsSubmitting(false);
    }
  };

  const onError = (errors: any) => {
    console.error("Errori di validazione:", errors);
    toast.error("❌ Completa tutti i campi obbligatori");
  };

  return (
    <div className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-lg shadow">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit, onError)} className="space-y-6">
          {/* Dati principali della richiesta */}
          <div className="space-y-4 p-4 bg-white/80 dark:bg-gray-800/80 rounded-lg border">
            <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">Informazioni Richiesta</h3>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 min-w-0">
                <FormField
                  control={form.control}
                  name="numeroRichiesta"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">n° Prot\Fatt</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Es. REQ001"
                          maxLength={6}
                          {...field}
                          className="w-full text-sm h-9 mt-1 bg-white dark:bg-gray-700"
                        />
                      </FormControl>
                      <FormMessage className="text-xs mt-1" />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex-1 min-w-0">
                <FormField
                  control={form.control}
                  name="nome"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">Nome e Cognome</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Es. Mario Rossi"
                          maxLength={40}
                          {...field}
                          className="w-full text-sm h-9 mt-1 bg-white dark:bg-gray-700"
                        />
                      </FormControl>
                      <FormMessage className="text-xs mt-1" />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <FormField
                control={form.control}
                name="data"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">Data</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full justify-start font-normal h-9 mt-1",
                              !field.value && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {field.value ? format(field.value, "dd/MM/yy") : "GG/MM/AA"}
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          locale={it}
                          disabled={(date) => date > new Date() || date < new Date("1900-01-01")}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage className="text-xs mt-1" />
                  </FormItem>
                )}
              />
            </div>
          </div>

          {/* Beni della richiesta */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">Beni Inclusi</h3>

            {beni.map((bene, index) => (
              <div 
                key={index} 
                className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-lg border space-y-4"
              >
                <div className="flex justify-between items-center">
                  <h4 className="font-medium text-gray-700 dark:text-gray-300">Bene {index + 1}</h4>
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

                <FormField
                  control={form.control}
                  name={`beni.${index}.categoria`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">Categoria</FormLabel>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-wrap gap-x-6 gap-y-2"
                      >
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="Notebook" id={`notebook-${index}`} />
                          </FormControl>
                          <FormLabel className="font-normal text-sm" htmlFor={`notebook-${index}`}>
                            Notebook
                          </FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="Pc Fisso" id={`pc-fisso-${index}`} />
                          </FormControl>
                          <FormLabel className="font-normal text-sm" htmlFor={`pc-fisso-${index}`}>
                            Pc Fisso
                          </FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="Smartphone" id={`smartphone-${index}`} />
                          </FormControl>
                          <FormLabel className="font-normal text-sm" htmlFor={`smartphone-${index}`}>
                            Smartphone
                          </FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="Monitor" id={`monitor-${index}`} />
                          </FormControl>
                          <FormLabel className="font-normal text-sm" htmlFor={`monitor-${index}`}>
                            Monitor
                          </FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="Accessori" id={`accessori-${index}`} />
                          </FormControl>
                          <FormLabel className="font-normal text-sm" htmlFor={`accessori-${index}`}>
                            Accessori
                          </FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="SIM" id={`sim-${index}`} />
                          </FormControl>
                          <FormLabel className="font-normal text-sm" htmlFor={`sim-${index}`}>
                            SIM
                          </FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="Altro" id={`altro-${index}`} />
                          </FormControl>
                          <FormLabel className="font-normal text-sm" htmlFor={`altro-${index}`}>
                            Altro
                          </FormLabel>
                        </FormItem>
                      </RadioGroup>
                      <FormMessage className="text-xs mt-1" />
                    </FormItem>
                  )}
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <FormField
                      control={form.control}
                      name={`beni.${index}.seriale`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">Seriale</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Inserisci seriale"
                              maxLength={24}
                              {...field}
                              className="w-full text-sm h-9 mt-1 bg-white dark:bg-gray-700"
                            />
                          </FormControl>
                          <FormMessage className="text-xs mt-1" />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div>
                    <FormField
                      control={form.control}
                      name={`beni.${index}.modello`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">Modello</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Inserisci modello"
                              {...field}
                              className="w-full text-sm h-9 mt-1 bg-white dark:bg-gray-700"
                            />
                          </FormControl>
                          <FormMessage className="text-xs mt-1" />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                <FormField
                  control={form.control}
                  name={`beni.${index}.stato`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">Stato del bene</FormLabel>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                      >
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="nuovo" id={`nuovo-${index}`} />
                          </FormControl>
                          <FormLabel className="font-normal" htmlFor={`nuovo-${index}`}>
                            Nuovo
                          </FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="vecchio" id={`vecchio-${index}`} />
                          </FormControl>
                          <FormLabel className="font-normal" htmlFor={`vecchio-${index}`}>
                            Vecchio
                          </FormLabel>
                        </FormItem>
                      </RadioGroup>
                      <FormMessage className="text-xs mt-1" />
                    </FormItem>
                  )}
                />

                {/* Campo condizionale per SIM */}
                {bene.categoria === "SIM" && (
                  <div className="space-y-4 p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg border">
                    <div className="flex items-center gap-2">
                      <svg className="h-4 w-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                      </svg>
                      <span className="font-medium text-gray-700 dark:text-gray-300">Informazioni SIM</span>
                    </div>
                    
                    <FormField
                      control={form.control}
                      name={`beni.${index}.numeroTelefono`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">Numero di Telefono</FormLabel>
                          <FormControl>
                            <div className="flex items-center gap-2">
                              <svg className="h-4 w-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                              </svg>
                              <Input
                                placeholder="Inserisci numero (es. 3331234567)"
                                {...field}
                                className="w-full text-sm h-9 mt-1 bg-white dark:bg-gray-700"
                              />
                            </div>
                          </FormControl>
                          <FormMessage className="text-xs mt-1" />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name={`beni.${index}.pin`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">PIN</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Inserisci PIN"
                                {...field}
                                className="w-full text-sm h-9 mt-1 bg-white dark:bg-gray-700"
                              />
                            </FormControl>
                            <FormMessage className="text-xs mt-1" />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name={`beni.${index}.puk`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">PUK</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Inserisci PUK"
                                {...field}
                                className="w-full text-sm h-9 mt-1 bg-white dark:bg-gray-700"
                              />
                            </FormControl>
                            <FormMessage className="text-xs mt-1" />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name={`beni.${index}.iccid`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">ICCID</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Inserisci ICCID"
                                {...field}
                                className="w-full text-sm h-9 mt-1 bg-white dark:bg-gray-700"
                              />
                            </FormControl>
                            <FormMessage className="text-xs mt-1" />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name={`beni.${index}.nmu`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">NMU</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Inserisci NMU"
                                {...field}
                                className="w-full text-sm h-9 mt-1 bg-white dark:bg-gray-700"
                              />
                            </FormControl>
                            <FormMessage className="text-xs mt-1" />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name={`beni.${index}.operatore`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">Operatore</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Inserisci operatore"
                              {...field}
                              className="w-full text-sm h-9 mt-1 bg-white dark:bg-gray-700"
                            />
                          </FormControl>
                          <FormMessage className="text-xs mt-1" />
                        </FormItem>
                      )}
                    />
                  </div>
                )}

                {/* Campo condizionale per Smartphone */}
                {bene.categoria === "Smartphone" && (
                  <div className="space-y-4 p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg border">
                    <div className="flex items-center gap-2">
                      <svg className="h-4 w-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                      </svg>
                      <span className="font-medium text-gray-700 dark:text-gray-300">Informazioni Smartphone</span>
                    </div>
                    
                    <FormField
                      control={form.control}
                      name={`beni.${index}.imei1`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">IMEI 1</FormLabel>
                          <FormControl>
                            <div className="flex items-center gap-2">
                              <svg className="h-4 w-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                              </svg>
                              <Input
                                placeholder="Inserisci IMEI (15 cifre)"
                                {...field}
                                className="w-full text-sm h-9 mt-1 bg-white dark:bg-gray-700"
                              />
                            </div>
                          </FormControl>
                          <FormMessage className="text-xs mt-1" />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name={`beni.${index}.imei2`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">IMEI 2</FormLabel>
                          <FormControl>
                            <div className="flex items-center gap-2">
                              <svg className="h-4 w-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                              </svg>
                              <Input
                                placeholder="Inserisci IMEI (15 cifre)"
                                {...field}
                                className="w-full text-sm h-9 mt-1 bg-white dark:bg-gray-700"
                              />
                            </div>
                          </FormControl>
                          <FormMessage className="text-xs mt-1" />
                        </FormItem>
                      )}
                    />
                  </div>
                )}

                {/* Campo condizionale per Monitor */}
                {bene.categoria === "Monitor" && (
                  <div className="space-y-4 p-4 bg-purple-50 dark:bg-purple-900/30 rounded-lg border">
                    <div className="flex items-center gap-2">
                      <svg className="h-4 w-4 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
                      </svg>
                      <span className="font-medium text-gray-700 dark:text-gray-300">Informazioni Monitor</span>
                    </div>
                    
                    <FormField
                      control={form.control}
                      name={`beni.${index}.descrizione`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">Descrizione</FormLabel>
                          <FormControl>
                            <div className="flex items-center gap-2">
                              <svg className="h-4 w-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586a2 2 0 012.828 2.828l-9.414 9.414"></path>
                              </svg>
                              <Input
                                placeholder="Descrivi il monitor in dettaglio"
                                {...field}
                                className="w-full text-sm h-9 mt-1 bg-white dark:bg-gray-700"
                              />
                            </div>
                          </FormControl>
                          <FormMessage className="text-xs mt-1" />
                        </FormItem>
                      )}
                    />
                  </div>
                )}

                {/* Campo condizionale per Altro */}
                {bene.categoria === "Altro" && (
                  <div className="space-y-4 p-4 bg-purple-50 dark:bg-purple-900/30 rounded-lg border">
                    <div className="flex items-center gap-2">
                      <svg className="h-4 w-4 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586a2 2 0 012.828 2.828l-9.414 9.414"></path>
                      </svg>
                      <span className="font-medium text-gray-700 dark:text-gray-300">Descrizione Dettagliata</span>
                    </div>
                    
                    <FormField
                      control={form.control}
                      name={`beni.${index}.descrizione`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">Descrizione</FormLabel>
                          <FormControl>
                            <div className="flex items-center gap-2">
                              <svg className="h-4 w-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586a2 2 0 012.828 2.828l-9.414 9.414"></path>
                              </svg>
                              <Input
                                placeholder="Descrivi il bene in dettaglio"
                                {...field}
                                className="w-full text-sm h-9 mt-1 bg-white dark:bg-gray-700"
                              />
                            </div>
                          </FormControl>
                          <FormMessage className="text-xs mt-1" />
                        </FormItem>
                      )}
                    />
                  </div>
                )}

                {/* Provenienza per beni vecchi */}
                {bene.stato === "vecchio" && (
                  <FormField
                    control={form.control}
                    name={`beni.${index}.provenienza`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">Provenienza*</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Da dove proviene il bene?"
                            {...field}
                            className="w-full text-sm h-9 mt-1 bg-white dark:bg-gray-700"
                          />
                        </FormControl>
                        <FormMessage className="text-xs mt-1" />
                      </FormItem>
                    )}
                  />
                )}

                <FormField
                  control={form.control}
                  name={`beni.${index}.note`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">Note</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Eventuali note aggiuntive"
                          maxLength={600}
                          {...field}
                          className="w-full max-w-md text-sm h-9 mt-1 bg-white dark:bg-gray-700"
                        />
                      </FormControl>
                      <FormMessage className="text-xs mt-1" />
                    </FormItem>
                  )}
                />
              </div>
            ))}
          </div>

          {/* Pulsante di aggiunta bene */}
          <Button
            type="button"
            variant="outline"
            onClick={addBene}
            className="w-full text-green-600 hover:text-green-800 hover:bg-green-50 dark:hover:bg-green-900/30 border-green-200 dark:border-green-900"
          >
            <Plus className="h-4 w-4 mr-2" />
            Aggiungi Bene
          </Button>

          {/* Pulsante di submit */}
          <Button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white h-10"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Aggiunta in corso..." : "Aggiungi Richiesta"}
          </Button>
        </form>
      </Form>
    </div>
  );
}