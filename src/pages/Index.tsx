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
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

type DataItem = {
  id: string;
  seriale: string;
  categoria: string;
  modello: string;
  nome: string;
  data: string;
  stato: string;
  provenienza?: string;
  note?: string;
  numero_richiesta?: string;
  numeroTelefono?: string;
  imei?: string;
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
      numero_richiesta: data.numeroRichiesta,
      seriale: data.seriale,
      categoria: data.categoria,
      modello: data.modello,
      nome: data.nome,
      data: data.data.toISOString().split("T")[0],
      stato: data.stato,
      provenienza: data.provenienza,
      note: data.note,
      numeroTelefono: data.numeroTelefono,
      imei: data.imei,
    };

    setDataList([newItem, ...dataList]);
    setFilteredData([newItem, ...dataList]);
    alert("✅ Dato aggiunto con successo!");
  };

  const handleDelete = (id: string) => {
    setDataList(dataList.filter((item) => item.id !== id));
    setFilteredData(filteredData.filter((item) => item.id !== id));
    alert("🗑️ Dato eliminato");
  };

  const exportToCSV = () => {
    if (dataList.length === 0) {
      alert("Nessun dato da esportare.");
      return;
    }

    const headers = ["Num. Richiesta", "Seriale", "Categoria", "Modello", "Nome", "Data", "Stato", "Provenienza", "Note", "Numero Telefono", "IMEI"];
    const rows = dataList.map((item) => [
      item.numero_richiesta || "",
      item.seriale,
      item.categoria,
      item.modello,
      item.nome,
      item.data,
      item.stato,
      item.provenienza || "",
      item.note || "",
      item.numeroTelefono || "",
      item.imei || ""
    ]);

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

    alert("✅ Dati esportati in formato CSV con successo!");
  };

  const importFromCSV = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      const lines = text.split("\n");
      const headers = lines[0].split(";").map(h => h.trim());

      const expectedHeaders = ["Num. Richiesta", "Seriale", "Categoria", "Modello", "Nome", "Data", "Stato", "Provenienza", "Note", "Numero Telefono", "IMEI"];
      if (headers.length !== expectedHeaders.length || !expectedHeaders.every((h, i) => headers[i] === h)) {
        alert("❌ Il file CSV non ha il formato corretto.");
        return;
      }

      const importedData: DataItem[] = [];
      for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;

        const values = line.split(";").map(val => val.replace(/^"|"$/g, "").trim());

        if (values.length < 7) continue;

        const [
          numero_richiesta,
          seriale,
          categoria,
          modello,
          nome,
          data,
          stato,
          provenienza = "",
          note = "",
          numeroTelefono = "",
          imei = ""
        ] = values;

        importedData.push({
          id: Date.now() + i + "",
          seriale,
          categoria,
          modello,
          nome,
          data,
          stato: stato as "nuovo" | "vecchio",
          provenienza: provenienza || undefined,
          note: note || undefined,
          numero_richiesta: numero_richiesta || undefined,
          numeroTelefono: numeroTelefono || undefined,
          imei: imei || undefined,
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
        alert(`✅ ${importedData.length} record importati con successo!`);
      } else {
        alert("❌ Nessun dato valido trovato nel file.");
      }
    };
    reader.readAsText(file, "utf-8");
    event.target.value = "";
  };

  const handleCreatePDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Elenco Beni Aziendali", 14, 22);
    doc.setFontSize(11);
    doc.text("Generato il: " + format(new Date(), "PPP", { locale: it }), 14, 30);
    
    autoTable(doc, {
      startY: 40,
      head: [['Num. Richiesta', 'Seriale', 'Categoria', 'Modello', 'Nome', 'Data', 'Stato', 'Provenienza', 'Note', 'Numero Telefono', 'IMEI']],
      body: filteredData.map(item => [
        item.numero_richiesta || '',
        item.seriale,
        item.categoria,
        item.modello,
        item.nome,
        format(new Date(item.data), 'PPP', { locale: it }),
        item.stato,
        item.provenienza || '',
        item.note || '',
        item.numeroTelefono || '',
        item.imei || ''
      ]),
      theme: 'striped',
      styles: { fontSize: 10 },
      headStyles: { fillColor: [26, 188, 156] }
    });
    
    doc.save('elenco_beni_aziendali.pdf');
  };

  const handleSearch = ({
    seriale,
    nome,
    provenienza,
    data,
  }: {
    seriale: string;
    nome: string;
    provenienza: string;
    data: Date | undefined;
  }) => {
    const results = dataList.filter((item) => {
      return (
        (seriale === "" || item.seriale.toLowerCase().includes(seriale.toLowerCase())) &&
        (nome === "" || item.nome.toLowerCase().includes(nome.toLowerCase())) &&
        (provenienza === "" || item.provenienza?.toLowerCase().includes(provenienza.toLowerCase())) &&
        (data === undefined || item.data === format(data, "yyyy-MM-dd"))
      );
    });
    setFilteredData(results);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <header className="fixed top-0 left-0 right-0 p-4 z-50 flex justify-end items-center bg-white/80 dark:bg-gray-900/80 backdrop-blur-md">
        <ThemeToggle />
      </header>
      <main className="container mx-auto px-4 pt-16 pb-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center mb-8"
        >
          <h1 className="text-4xl font-extrabold text-center bg-clip-text text-transparent bg-gradient-to-r from-brand-600 to-brand-800 dark:from-brand-400 dark:to-brand-600">
            🏢 Gestione Assegnazione Aziendale
          </h1>
        </motion.div>
        <p className="text-center text-gray-600 dark:text-gray-300 mb-6 text-lg">
          Inserisci i dati dei beni e cerca in tempo reale.
        </p>

        <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-3">
          <div className="lg:col-span-1 space-y-6">
            <DataForm onSubmit={handleAddData} />
            
            <div className="w-full text-center">
              <Button
                onClick={handleCreatePDF}
                variant="outline"
                className="bg-red-50 hover:bg-red-100 text-red-700 dark:text-red-300 font-semibold px-8 py-6 text-lg rounded-xl border-2"
              >
                🖨️ Stampa Inventario Assegnazioni
              </Button>
            </div>

            <div className="w-full text-center">
              <Button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                variant="outline"
                className="bg-brand-50 hover:bg-brand-100 text-brand-700 dark:text-brand-300 font-semibold px-6 py-3 text-base rounded-lg border-2"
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
              >
                <SearchForm onSearch={handleSearch} onPrint={handleCreatePDF} />
              </motion.div>
            )}
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white flex items-center gap-2">
              📄 Dati Inseriti
              <span className="text-sm bg-brand-100 dark:bg-brand-900 px-2 py-1 rounded-full text-brand-700 dark:text-brand-300">
                {filteredData.length}
              </span>
            </h2>
            {filteredData.length === 0 ? (
              <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-xl shadow">
                <p className="text-gray-500 dark:text-gray-400 text-lg">
                  {isSearchOpen ? "Nessun risultato trovato." : "Nessun dato inserito."}
                </p>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2">
                {filteredData.map((item) => (
                  <DataCard
                    key={item.id}
                    data={{
                      ...item,
                      data: new Date(item.data),
                    }}
                    onDelete={() => handleDelete(item.id)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="text-center mt-12">
          <h3 className="text-lg font-medium mb-4 text-gray-700 dark:text-gray-300">📊 Backup & Condivisione</h3>
          <div className="flex flex-wrap justify-center gap-6">
            <Button
              onClick={exportToCSV}
              variant="outline"
              className="bg-green-50 hover:bg-green-100 text-green-700 dark:text-green-300 font-semibold px-6 py-3 text-base rounded-lg min-w-[140px]"
            >
              📥 Esporta in CSV
            </Button>
            <div className="flex flex-col items-center">
              <Button
                asChild
                variant="outline"
                className="bg-blue-50 hover:bg-blue-100 text-blue-700 dark:text-blue-300 font-semibold px-6 py-3 text-base rounded-lg min-w-[140px]"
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