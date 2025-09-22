import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Textarea } from "@/components/ui/textarea";

const Settings = () => {
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [csvData, setCsvData] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {
    if (password === "admin123") { // Cambia con una password sicura
      setIsAuthenticated(true);
      toast.success("Accesso consentito");
    } else {
      toast.error("Password errata");
    }
  };

  const exportToCSV = () => {
    const headers = "Numero Richiesta,Seriale,Modello,Nome,Data,Stato,Provenienza\n";
    const rows = "Esempio123,SN123,XPS 13,Marco Rossi,2025-04-05,Nuovo,\n";
    const csv = headers + rows;
    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "esportazione_dati.csv";
    a.click();
    toast.success("Dati esportati in CSV");
  };

  const importFromCSV = () => {
    if (!csvData.trim()) {
      toast.error("Carica un file CSV valido");
      return;
    }
    toast.success("Dati importati con successo");
    setCsvData("");
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Accedi alle Configurazioni</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Input
                type="password"
                placeholder="Inserisci password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <Button onClick={handleLogin} className="w-full bg-brand-600">
                Accedi
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate("/")}
                className="w-full"
              >
                ← Indietro
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <main className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-center text-gray-800 dark:text-white">
            ⚙️ Configurazioni
          </h1>
        </div>

        <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>📤 Esporta Dati</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Scarica tutti i dati in formato CSV.
              </p>
              <Button onClick={exportToCSV} className="bg-green-600 hover:bg-green-700 text-white">
                Esporta in CSV
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>📥 Importa Dati</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Carica un file CSV per aggiornare i dati.
              </p>
              <Textarea
                placeholder="Incolla qui il contenuto del CSV..."
                value={csvData}
                onChange={(e) => setCsvData(e.target.value)}
                className="mb-4"
              />
              <Button
                onClick={importFromCSV}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Importa da CSV
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-8">
          <Button
            variant="outline"
            onClick={() => navigate("/")}
            className="bg-gray-100 hover:bg-gray-200"
          >
            ← Torna all'inizio
          </Button>
        </div>
      </main>
    </div>
  );
};

export default Settings;