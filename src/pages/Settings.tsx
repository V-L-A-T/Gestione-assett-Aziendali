import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Label } from "@/components/ui/label";

const Settings = () => {
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [assignmentText, setAssignmentText] = useState(`Con la presente Le vengono assegnati i seguenti beni:

I beni le vengono consegnati alle seguenti condizioni:

a. l’uso si intende autorizzato per tutta la durata del rapporto di lavoro;
b. il bene sopra descritto deve servire esclusivamente per adempiere le mansioni lavorative assegnate
c. il dipendente si obbliga a conservare e a custodire il bene in oggetto con cura e massima
   diligenza, ed a non cedere neppure temporaneamente l’uso del bene sopra individuato a terzi, né a titolo gratuito, né a
   titolo oneroso, e di restituire lo stesso entro il termine di cui alla lett. a), nello stato attuale,
   salvo il normale deterioramento d’uso;
d. sono a carico della società gli oneri di riparazione e le spese derivanti dall’utilizzo del suddetto
   bene
e. Il bene assegnato è, e resterà, di esclusiva proprietà della società; la lettura ed approvazione
   del presente documento, dunque, rappresenta la rinuncia a qualsiasi tipo di rivalsa sul bene stesso;
f. Tutto il traffico sviluppato di qualsiasi natura (SMS, voce, internet, ecc…) verso qualsiasi
   direttrice/destinazione è integralmente sotto la responsabilità dell’assegnatario che, accettando
   la presente, si assume tutte le responsabilità derivanti dall’utilizzo dei servizi connessi.`);
  
  const [returnText, setReturnText] = useState(`Con la presente Le confermiamo la restituzione dei seguenti beni:

Il dipendente dichiara di restituire i beni aziendali alle seguenti condizioni:

a. i beni sono restituiti entro la fine del rapporto di lavoro;
b. i beni sono restituiti in buone condizioni, salvo il normale deterioramento d'uso;
c. il dipendente dichiara di aver restituito tutti i beni aziendali assegnati;
d. la società prende atto della restituzione dei beni sopra indicati;
e. con la presente restituzione, si intende estinto ogni diritto o pretesa relativamente ai beni restituiti.`);

  const navigate = useNavigate();

  const handleLogin = () => {
    if (password === "admin123") {
      setIsAuthenticated(true);
      toast.success("Accesso consentito");
    } else {
      toast.error("Password errata");
    }
  };

  const handleSave = () => {
    // Salva i testi in localStorage
    localStorage.setItem('pdfAssignmentText', assignmentText);
    localStorage.setItem('pdfReturnText', returnText);
    toast.success("Testi salvati con successo");
  };

  // Carica i testi salvati al mount
  useState(() => {
    const savedAssignmentText = localStorage.getItem('pdfAssignmentText');
    const savedReturnText = localStorage.getItem('pdfReturnText');
    
    if (savedAssignmentText) setAssignmentText(savedAssignmentText);
    if (savedReturnText) setReturnText(savedReturnText);
  });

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
              <Button onClick={handleLogin} className="w-full bg-blue-600 hover:bg-blue-700">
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
            ⚙️ Configurazione Testi PDF
          </h1>
        </div>

        <div className="grid gap-8 md:grid-cols-1">
          <Card>
            <CardHeader>
              <CardTitle>📝 Testo Assegnazione</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Modifica il testo che appare nei PDF di assegnazione.
              </p>
              <Textarea
                value={assignmentText}
                onChange={(e) => setAssignmentText(e.target.value)}
                className="min-h-[300px] font-mono text-sm"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>📝 Testo Restituzione</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Modifica il testo che appare nei PDF di restituzione.
              </p>
              <Textarea
                value={returnText}
                onChange={(e) => setReturnText(e.target.value)}
                className="min-h-[300px] font-mono text-sm"
              />
            </CardContent>
          </Card>

          <div className="flex justify-end space-x-4 pt-4">
            <Button
              variant="outline"
              onClick={() => navigate("/")}
              className="bg-gray-100 hover:bg-gray-200"
            >
              ← Annulla
            </Button>
            <Button
              onClick={handleSave}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              ✅ Salva Modifiche
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Settings;