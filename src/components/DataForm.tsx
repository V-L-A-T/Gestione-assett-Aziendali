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
import { CalendarIcon, Phone, Fingerprint } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { toast } from "sonner";

const formSchema = z.object({
  numeroRichiesta: z.string().min(1, "Obbligatorio").max(6, "Max 6 caratteri"),
  seriale: z.string().min(1, "Obbligatorio").max(24, "Max 24 caratteri"),
  categoria: z.string().min(1, "Seleziona una categoria"),
  modello: z.string().min(1, "Obbligatorio").max(100, "Max 100 caratteri"),
  modelloAltro: z.string().min(1, "Specificare il tipo di bene").max(100, "Max 100 caratteri").optional(),
  nome: z.string().min(1, "Obbligatorio").max(40, "Max 40 caratteri"),
  data: z.date({
    required_error: "La data è obbligatoria",
  }),
  stato: z.enum(["nuovo", "vecchio"], {
    errorMap: () => ({ message: "Seleziona lo stato" }),
  }),
  provenienza: z.string().optional(),
  descrizione: z.string().max(200, "Max 200 caratteri").optional(),
  note: z.string().max(500, "Max 500 caratteri").optional(),
  numeroTelefono: z.string().optional().refine((val) => !val || /^\d{10,13}$/.test(val), {
    message: "Inserisci un numero di telefono valido (10-13 cifre)",
  }),
  imei: z.string().optional().refine((val) => !val || /^\d{15}$/.test(val), {
    message: "IMEI deve essere composto da 15 cifre",
  }),
});

export type FormData = z.infer<typeof formSchema>;

interface DataFormProps {
  onSubmit: (data: FormData) => void;
}

export function DataForm({ onSubmit }: DataFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      numeroRichiesta: "",
      seriale: "",
      categoria: "",
      modello: "",
      modelloAltro: "",
      nome: "",
      data: undefined,
      stato: "nuovo",
      provenienza: "",
      descrizione: "",
      note: "",
      numeroTelefono: "",
      imei: "",
    },
  });

  const categoria = form.watch("categoria");

  const handleSubmit = async (data: FormData) => {
    try {
      setIsSubmitting(true);
      setSubmitError(null);
      
      // Se la categoria è "Altro" o "Accessori", usa il valore del campo modelloAltro
      if ((categoria === "Altro" || categoria === "Accessori") && data.modelloAltro) {
        data.modello = data.modelloAltro;
      }

      console.log("Form valido, dati:", data);
      onSubmit(data);
      form.reset({
        numeroRichiesta: "",
        seriale: "",
        categoria: "",
        modello: "",
        modelloAltro: "",
        nome: "",
        data: undefined,
        stato: "nuovo",
        provenienza: "",
        descrizione: "",
        note: "",
        numeroTelefono: "",
        imei: "",
      });
      toast.success("✅ Dato aggiunto!");
    } catch (error) {
      console.error("Errore nel submit:", error);
      setSubmitError("Errore imprevisto");
      toast.error("❌ Errore");
    } finally {
      setIsSubmitting(false);
    }
  };

  const onError = (errors: any) => {
    console.error("Errori di validazione:", errors);
    toast.error("❌ Completa tutti i campi obbligatori");
  };

  return (
    <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit, onError)} className="space-y-4">
          {/* Numero Richiesta e Seriale */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 min-w-0">
              <FormField
                control={form.control}
                name="numeroRichiesta"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">Num. Richiesta</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Es. REQ001"
                        maxLength={6}
                        {...field}
                        className="w-full text-sm h-9 mt-1"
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
                name="seriale"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">Seriale</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Inserisci seriale"
                        maxLength={24}
                        {...field}
                        className="w-full text-sm h-9 mt-1"
                      />
                    </FormControl>
                    <FormMessage className="text-xs mt-1" />
                  </FormItem>
                )}
              />
            </div>
          </div>

          {/* Categoria */}
          <FormField
            control={form.control}
            name="categoria"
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
                      <RadioGroupItem value="Notebook" id="notebook" />
                    </FormControl>
                    <FormLabel className="font-normal text-sm" htmlFor="notebook">
                      Notebook
                    </FormLabel>
                  </FormItem>
                  <FormItem className="flex items-center space-x-2 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="Pc Fisso" id="pc-fisso" />
                    </FormControl>
                    <FormLabel className="font-normal text-sm" htmlFor="pc-fisso">
                      Pc Fisso
                    </FormLabel>
                  </FormItem>
                  <FormItem className="flex items-center space-x-2 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="Smartphone" id="smartphone" />
                    </FormControl>
                    <FormLabel className="font-normal text-sm" htmlFor="smartphone">
                      Smartphone
                    </FormLabel>
                  </FormItem>
                  <FormItem className="flex items-center space-x-2 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="Accessori" id="accessori" />
                    </FormControl>
                    <FormLabel className="font-normal text-sm" htmlFor="accessori">
                      Accessori
                    </FormLabel>
                  </FormItem>
                  <FormItem className="flex items-center space-x-2 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="SIM" id="sim" />
                    </FormControl>
                    <FormLabel className="font-normal text-sm" htmlFor="sim">
                      SIM
                    </FormLabel>
                  </FormItem>
                  <FormItem className="flex items-center space-x-2 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="Altro" id="altro" />
                    </FormControl>
                    <FormLabel className="font-normal text-sm" htmlFor="altro">
                      Altro
                    </FormLabel>
                  </FormItem>
                </RadioGroup>
                <FormMessage className="text-xs mt-1" />
              </FormItem>
            )}
          />

          {/* Campo condizionale per SIM */}
          {categoria === "SIM" && (
            <div className="space-y-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-blue-500" />
                <span className="font-medium text-gray-700 dark:text-gray-300">Informazioni SIM</span>
              </div>
              
              <FormField
                control={form.control}
                name="numeroTelefono"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">Numero di Telefono</FormLabel>
                    <FormControl>
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-gray-500" />
                        <Input
                          placeholder="Inserisci numero (es. 3331234567)"
                          {...field}
                          className="w-full text-sm h-9 mt-1"
                        />
                      </div>
                    </FormControl>
                    <FormMessage className="text-xs mt-1" />
                  </FormItem>
                )}
              />
            </div>
          )}

          {/* Campo condizionale per Smartphone */}
          {categoria === "Smartphone" && (
            <div className="space-y-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border">
              <div className="flex items-center gap-2">
                <Fingerprint className="h-4 w-4 text-blue-500" />
                <span className="font-medium text-gray-700 dark:text-gray-300">Informazioni Smartphone</span>
              </div>
              
              <FormField
                control={form.control}
                name="imei"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">IMEI</FormLabel>
                    <FormControl>
                      <div className="flex items-center gap-2">
                        <Fingerprint className="h-4 w-4 text-gray-500" />
                        <Input
                          placeholder="Inserisci IMEI (15 cifre)"
                          {...field}
                          className="w-full text-sm h-9 mt-1"
                        />
                      </div>
                    </FormControl>
                    <FormMessage className="text-xs mt-1" />
                  </FormItem>
                )}
              />
            </div>
          )}

          {/* Modello e Descrizione */}
          <div className="space-y-2">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 min-w-0">
                <FormField
                  control={form.control}
                  name="modello"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">Modello</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Inserisci modello"
                          {...field}
                          className="w-full text-sm h-9 mt-1"
                        />
                      </FormControl>
                      <FormMessage className="text-xs mt-1" />
                    </FormItem>
                  )}
                />
              </div>
              {(categoria === "Accessori" || categoria === "Altro") && (
                <div className="flex-1 min-w-0">
                  <FormField
                    control={form.control}
                    name="descrizione"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">Descrizione</FormLabel>
                        <FormControl>
                          <Input
                            placeholder={categoria === "Accessori" ? "Specificare tipo e caratteristiche" : "Specificare caratteristiche del bene"}
                            {...field}
                            className="w-full text-sm h-9 mt-1"
                          />
                        </FormControl>
                        <FormMessage className="text-xs mt-1" />
                      </FormItem>
                    )}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Nome e Data */}
          <div className="flex flex-col sm:flex-row gap-4">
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
                        className="w-full text-sm h-9 mt-1"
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

          {/* Stato e Provenienza */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 min-w-0">
              <FormField
                control={form.control}
                name="stato"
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
                          <RadioGroupItem value="nuovo" id="nuovo" />
                        </FormControl>
                        <FormLabel className="font-normal" htmlFor="nuovo">
                          Nuovo
                        </FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="vecchio" id="vecchio" />
                        </FormControl>
                        <FormLabel className="font-normal" htmlFor="vecchio">
                          Vecchio
                        </FormLabel>
                      </FormItem>
                    </RadioGroup>
                    <FormMessage className="text-xs mt-1" />
                  </FormItem>
                )}
              />
            </div>
            {form.watch("stato") === "vecchio" && (
              <div className="flex-1 min-w-0">
                <FormField
                  control={form.control}
                  name="provenienza"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">Provenienza*</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Da dove proviene il bene?"
                          {...field}
                          className="w-full text-sm h-9 mt-1"
                        />
                      </FormControl>
                      <FormMessage className="text-xs mt-1" />
                    </FormItem>
                  )}
                />
              </div>
            )}
          </div>

          {/* Note */}
          <FormField
            control={form.control}
            name="note"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">Note</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Eventuali note aggiuntive"
                    maxLength={500}
                    {...field}
                    className="w-full max-w-md text-sm h-9 mt-1"
                  />
                </FormControl>
                <FormMessage className="text-xs mt-1" />
              </FormItem>
            )}
          />

          {/* Pulsante di submit */}
          <Button
            type="submit"
            className="w-full bg-brand-600 hover:bg-brand-700 text-white h-10"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Aggiunta in corso..." : "Aggiungi Dato"}
          </Button>

          {submitError && (
            <p className="text-sm text-red-500 mt-2">
              Errore: {submitError}
            </p>
          )}
        </form>
      </Form>
    </div>
  );
}