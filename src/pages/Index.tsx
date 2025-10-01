import { useState, useEffect } from "react";
import { DataForm, type FormData } from "@/components/DataForm";
import { DataCard } from "@/components/DataCard";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { SearchForm } from "@/components/SearchForm";
import { format } from "date-fns";
import { it } from "date-fns/locale";
import { SettingsLink } from "@/components/SettingsLink";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

type DataItem = {
  id: string;
  numeroRichiesta: string;
  nome: string;
  codiceFiscale?: string;
  sede: string;
  area: string;
  note: string;
  data: string;
  beni: Array<{
    id: string;
    categoria: string;
    seriale: string;
    modello: string;
    stato: string;
    note?: string;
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

const LOCAL_STORAGE_KEY = "riccaItDataList";

const Index = () => {
  const [dataList, setDataList] = useState<DataItem[]>([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [filteredData, setFilteredData] = useState<DataItem[]>([]);
  const navigate = useNavigate();

  // Carica i dati da localStorage al mount
  useEffect(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setDataList(parsed);
          setFilteredData(parsed);
        }
      } catch (e) {
        console.error("Errore parsing dati locali", e);
      }
    }
  }, []);

  // Salva i dati in localStorage ogni volta che cambiano
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(dataList));
    } catch (e) {
      console.error("Impossibile salvare i dati localmente", e);
    }
  }, [dataList]);

  const handleAddData = (data: FormData) => {
    const newItem: DataItem = {
      id: Date.now().toString(),
      numeroRichiesta: data.numeroRichiesta,
      nome: data.nome,
      codiceFiscale: data.codiceFiscale,
      sede: data.sede,
      area: data.area,
      note: data.note,
      data: data.data.toISOString().split("T")[0],
      beni: data.beni.map(bene => ({
        id: Date.now().toString() + Math.random(),
        categoria: bene.categoria,
        seriale: bene.seriale,
        modello: bene.modello,
        stato: bene.stato,
        note: bene.note,
        imei1: bene.imei1,
        imei2: bene.imei2,
        pin: bene.pin,
        puk: bene.puk,
        iccid: bene.iccid,
        nmu: bene.nmu,
        operatore: bene.operatore,
        refRiassegnazione: bene.refRiassegnazione,
        descrizione: bene.descrizione,
        fornitore: bene.fornitore,
        numeroFattura: bene.numeroFattura,
      })),
    };

    setDataList([newItem, ...dataList]);
    setFilteredData([newItem, ...dataList]);
  };

  const handleDelete = (id: string) => {
    setDataList(dataList.filter((item) => item.id !== id));
    setFilteredData(filteredData.filter((item) => item.id !== id));
  };

  const exportToCSV = () => {
    if (dataList.length === 0) {
      alert("Nessun dato da esportare.");
      return;
    }

    const headers = ["Num. Richiesta", "Nome", "Sede", "Area", "Note", "Data", "Categoria", "Modello", "Seriale", "Stato", "REF", "Note", "IMEI", "Operatore", "PIN", "PUK", "ICCID", "NMU", "Fornitore", "Numero Fattura"];
    const rows: string[][] = [];
    
    dataList.forEach(item => {
      item.beni.forEach(bene => {
        rows.push([
          item.numeroRichiesta,
          item.nome,
          item.sede,
          item.area,
          item.note,
          item.data,
          bene.categoria,
          bene.modello,
          bene.seriale,
          bene.stato,
          bene.refRiassegnazione || "",
          bene.note || "",
          bene.imei1 || "",
          bene.operatore || "",
          bene.pin || "",
          bene.puk || "",
          bene.iccid || "",
          bene.nmu || "",
          bene.fornitore || "",
          bene.numeroFattura || ""
        ]);
      });
    });

    let csvContent = "data:text/csv;charset=utf-8,\uFEFF" + headers.join(";") + "\n";
    rows.forEach((row) => {
      csvContent += row.map((field) => (field.includes(";") ? `"${field}"` : field)).join(";") + "\n";
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "ricca_it_asset_export.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const importFromCSV = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      const lines = text.split("\n");
      const headers = lines[0].split(";").map(h => h.trim());

      const expectedHeaders = ["Num. Richiesta", "Nome", "Sede", "Area", "Note", "Data", "Categoria", "Modello", "Seriale", "Stato", "REF", "Note", "IMEI", "Operatore", "PIN", "PUK", "ICCID", "NMU", "Fornitore", "Numero Fattura"];
      if (headers.length !== expectedHeaders.length || !expectedHeaders.every((h, i) => headers[i] === h)) {
        alert("❌ Il file CSV non ha il formato corretto.");
        return;
      }

      const importedData: DataItem[] = [];
      const tempMap = new Map<string, DataItem>();

      for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;

        const values = line.split(";").map(val => val.replace(/^"|"$/g, "").trim());

        if (values.length < 7) continue;

        const [
          numeroRichiesta,
          nome,
          sede = "",
          area = "",
          note = "",
          data,
          categoria,
          modello,
          seriale,
          stato,
          refRiassegnazione = "",
          noteBene = "",
          imei = "",
          operatore = "",
          pin = "",
          puk = "",
          iccid = "",
          nmu = "",
          fornitore = "",
          numeroFattura = ""
        ] = values;

        // Controlla se esiste già una richiesta con questo numeroRichiesta
        const key = `${numeroRichiesta}-${nome}-${data}`;
        let request = tempMap.get(key);

        if (!request) {
          request = {
            id: Date.now().toString() + Math.random(),
            numeroRichiesta,
            nome,
            sede,
            area,
            note,
            data,
            beni: []
          };
          tempMap.set(key, request);
          importedData.push(request);
        }

        // Aggiungi il bene alla richiesta
        request.beni.push({
          id: Date.now().toString() + Math.random(),
          categoria,
          seriale,
          modello,
          stato: stato as "nuovo" | "vecchio",
          note: noteBene || undefined,
          imei1: imei || undefined,
          pin: pin || undefined,
          puk: puk || undefined,
          iccid: iccid || undefined,
          nmu: nmu || undefined,
          operatore: operatore || undefined,
          refRiassegnazione: refRiassegnazione || undefined,
          descrizione: undefined,
          fornitore: fornitore || undefined,
          numeroFattura: numeroFattura || undefined,
        });
      }

      if (importedData.length > 0) {
        const updatedList = [...importedData, ...dataList];
        setDataList(updatedList);
        setFilteredData(updatedList);
        try {
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedList));
        } catch (e) {
          console.error("Errore nel salvataggio locale", e);
        }
        alert(`✅ ${importedData.length} richieste importate con successo!`);
      } else {
        alert("❌ Nessun dato valido trovato nel file.");
      }
    };
    reader.readAsText(file, "utf-8");
    event.target.value = "";
  };

  const handleCreatePDF = () => {
    // Create a landscape (horizontal) document
    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4'
    });
    
    doc.setFontSize(18);
    doc.text("Elenco Beni Aziendali", 14, 22);
    doc.setFontSize(11);
    doc.text("Generato il: " + format(new Date(), "PPP", { locale: it }), 14, 30);
    
    const tableData: string[][] = [];
    filteredData.forEach(item => {
      // Validazione della data prima della formattazione
      const date = new Date(item.data);
      if (isNaN(date.getTime())) {
        console.error("Data non valida:", item.data);
        return;
      }
      
      item.beni.forEach(bene => {
        tableData.push([
          item.numeroRichiesta,
          item.nome,
          item.sede,
          item.area,
          item.note,
          format(date, 'PPP', { locale: it }),
          bene.categoria,
          bene.modello,
          bene.seriale,
          bene.stato,
          bene.refRiassegnazione || '',
          bene.note || '',
          bene.imei1 || '',
          bene.operatore || '',
          bene.pin || '',
          bene.puk || '',
          bene.iccid || '',
          bene.nmu || '',
          bene.fornitore || '',
          bene.numeroFattura || ''
        ]);
      });
    });
    
    autoTable(doc, {
      startY: 40,
      head: [['Num. Richiesta', 'Nome', 'Sede', 'Area', 'Note', 'Data', 'Categoria', 'Modello', 'Seriale', 'Stato', 'REF', 'Note', 'IMEI', 'Operatore', 'PIN', 'PUK', 'ICCID', 'NMU', 'Fornitore', 'Numero Fattura']],
      body: tableData,
      theme: 'striped',
      styles: { fontSize: 10 },
      headStyles: { fillColor: [10, 165, 233] }
    });
    
    doc.save('elenco_beni_aziendali.pdf');
  };

  const handleSearch = ({
    searchTerm,
    seriale,
    nome,
    provenienza,
    data,
  }: {
    searchTerm: string;
    seriale: string;
    nome: string;
    provenienza: string;
    data: Date | undefined;
  }) => {
    const results = dataList.filter((item) => {
      // Validazione della data
      const itemDate = new Date(item.data);
      if (isNaN(itemDate.getTime())) {
        console.error("Data non valida nel filtro:", item.data);
        return false;
      }

      // Cerca se c'è almeno un bene nella richiesta che corrisponde ai criteri
      const matchesBene = item.beni.some(bene => {
        // Crea una stringa con tutti i valori del bene per la ricerca globale
        const beneText = `${bene.categoria} ${bene.seriale} ${bene.modello} ${bene.stato} ${bene.note || ''} ${bene.imei1 || ''} ${bene.imei2 || ''} ${bene.pin || ''} ${bene.puk || ''} ${bene.iccid || ''} ${bene.nmu || ''} ${bene.operatore || ''} ${bene.refRiassegnazione || ''} ${bene.descrizione || ''} ${bene.fornitore || ''} ${bene.numeroFattura || ''}`.toLowerCase();
        
        // Crea una stringa con tutti i valori della richiesta per la ricerca globale
        const requestText = `${item.numeroRichiesta} ${item.nome} ${item.sede} ${item.area} ${item.note} ${item.data}`.toLowerCase();
        
        // Controlla se il termine di ricerca generico è presente
        const matchesSearchTerm = !searchTerm || 
          beneText.includes(searchTerm.toLowerCase()) || 
          requestText.includes(searchTerm.toLowerCase());
        
        // Controlla i filtri specifici
        const matchesSpecific = (
          (seriale === "" || bene.seriale.toLowerCase().includes(seriale.toLowerCase())) &&
          (provenienza === "" || bene.refRiassegnazione?.toLowerCase().includes(provenienza.toLowerCase()))
        );
        
        return matchesSearchTerm && matchesSpecific;
      });

      // Controlla se il nome corrisponde (per la ricerca specifica per nome)
      const matchesNome = nome === "" || item.nome.toLowerCase().includes(nome.toLowerCase());
      
      // Controlla se la data corrisponde
      const matchesData = data === undefined || itemDate.toISOString().split("T")[0] === data.toISOString().split("T")[0];

      return matchesBene && matchesNome && matchesData;
    });
    setFilteredData(results);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-200">
      <header className="fixed top-0 left-0 right-0 p-4 z-50 flex justify-between items-center bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold text-brand-700 dark:text-brand-400">
            Gestione Assegnazione Aziendale
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <SettingsLink />
          <ThemeToggle />
        </div>
      </header>
      <main className="container mx-auto px-4 pt-16 pb-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center mb-8"
        >
          <h1 className="text-4xl font-extrabold text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-400 dark:to-blue-600">
            Gestione Assegnazione Aziendale
          </h1>
        </motion.div>
        <p className="text-center text-gray-600 dark:text-gray-300 mb-6 text-lg">
          Inserisci le assegnazioni e cerca in tempo reale.
        </p>

        <div className="grid gap-8 md:grid-cols-1">
          {/* Form per inserire nuove assegnazioni */}
          <div className="space-y-6">
            <div className="grid gap-8 md:grid-cols-1">
              <div className="space-y-6">
                <DataForm onSubmit={handleAddData} />
              </div>
            </div>
            
            {/* Pulsante Cerca Dati centrato sotto il form */}
            <div className="flex justify-center mt-6">
              <Button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                variant="outline"
                className="bg-blue-50 hover:bg-blue-100 text-blue-700 dark:text-blue-300 font-semibold px-6 py-3 text-base rounded-lg border-2 min-w-[140px] transition-colors duration-200"
              >
                {isSearchOpen ? "❌ Chiudi Ricerca" : "🔍 Cerca Dati"}
              </Button>
            </div>

            {isSearchOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="mt-6"
              >
                <SearchForm onSearch={handleSearch} onPrint={handleCreatePDF} />
              </motion.div>
            )}
          </div>

          {/* Elenco delle assegnazioni inserite */}
          <div className="mt-12">
            <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white flex items-center gap-2">
              📄 Assegnazioni Inserite
              <span className="text-sm bg-blue-100 dark:bg-blue-900/30 px-2 py-1 rounded-full text-blue-700 dark:text-blue-300">
                {filteredData.length}
              </span>
            </h2>
            {filteredData.length === 0 ? (
              <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-xl shadow transition-colors duration-200">
                <p className="text-gray-500 dark:text-gray-400 text-lg">
                  {isSearchOpen ? "Nessun risultato trovato." : "Nessuna assegnazione inserita."}
                </p>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2">
                {filteredData.map((item) => {
                  // Validazione della data prima di passarla al componente
                  const date = new Date(item.data);
                  if (isNaN(date.getTime())) {
                    console.error("Data non valida:", item.data);
                    return null;
                  }
                  return (
                    <DataCard
                      key={item.id}
                      data={{
                        ...item,
                        data: date,
                      }}
                      onDelete={() => handleDelete(item.id)}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="text-center mt-12">
          <h3 className="text-lg font-medium mb-4 text-gray-700 dark:text-gray-300">📊 Azioni Rapide</h3>
          <div className="flex flex-wrap justify-center gap-6">
            <Button
              onClick={handleCreatePDF}
              variant="outline"
              className="bg-red-50 hover:bg-red-100 text-red-700 dark:text-red-300 font-semibold px-8 py-6 text-lg rounded-xl border-2 min-w-[200px] transition-colors duration-200"
            >
              🖨️ Stampa Inventario Assegnazioni
            </Button>
          </div>
        </div>

        <div className="text-center mt-12">
          <h3 className="text-lg font-medium mb-4 text-gray-700 dark:text-gray-300">📊 Backup & Condivisione</h3>
          <div className="flex flex-wrap justify-center gap-6">
            <Button
              onClick={exportToCSV}
              variant="outline"
              className="bg-green-50 hover:bg-green-100 text-green-700 dark:text-green-300 font-semibold px-6 py-3 text-base rounded-lg min-w-[140px] transition-colors duration-200"
            >
              📥 Esporta in CSV
            </Button>
            <div className="flex flex-col items-center">
              <Button
                asChild
                variant="outline"
                className="bg-blue-50 hover:bg-blue-100 text-blue-700 dark:text-blue-300 font-semibold px-6 py-3 text-base rounded-lg min-w-[140px] transition-colors duration-200"
              >
                <label htmlFor="csv-import" className="cursor-pointer">
                  📤 Importa da CSV
                </label>
              </Button>
              <input
                id="csv-import"
                type="file"
                accept=".csv"
                onChange={importFromCSV}
                className="hidden"
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Clicca per caricare un CSV
              </p>
            </div>
          </div>
        </div>
      </main>

      <footer className="mt-12 pb-6 text-center">
        <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center justify-center gap-1">
          <span className="text-red-500 text-lg">❤️</span>
          <span>by La Terra Valentino</span>
        </p>
      </footer>
    </div>
  );
};

export default Index;
