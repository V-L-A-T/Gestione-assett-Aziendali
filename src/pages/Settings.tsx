import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { generateAssignmentPDF, generateReturnPDF } from "@/components/AssignmentPDF";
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

  const [dbConfig, setDbConfig] = useState({
    dbType: 'local',
    backupPath: '',
    autoBackup: true,
    backupInterval: 'daily',
    connection: {
      host: 'localhost',
      port: '5432',
      username: '',
      password: '',
      database: '',
      connectionString: '',
      items: JSON.stringify([])
    },
    jsonBackup: {
      path: '',
      includeMedia: false,
      autoExport: true
    }
  });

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
    
    // Salva la configurazione del database
    localStorage.setItem('dbConfig', JSON.stringify(dbConfig));
    
    toast.success("Configurazioni salvate con successo");
  };

  // Carica i testi salvati al mount
  useEffect(() => {
    const savedAssignmentText = localStorage.getItem('pdfAssignmentText');
    const savedReturnText = localStorage.getItem('pdfReturnText');
    const savedDbConfig = localStorage.getItem('dbConfig');
    
    if (savedAssignmentText) setAssignmentText(savedAssignmentText);
    if (savedReturnText) setReturnText(savedReturnText);
    if (savedDbConfig) {
      try {
        setDbConfig(JSON.parse(savedDbConfig));
      } catch (e) {
        console.error("Errore parsing configurazione DB", e);
      }
    }

    // Creazione automatica del database
    const createDatabaseAutomatically = async () => {
      try {
        const response = await fetch("/api/create-db", { method: "POST" });
        if (response.ok) {
          toast.success("Database e tabelle creati automaticamente con successo");
        } else {
          toast.error("Errore durante la creazione automatica del database");
        }
      } catch (error) {
        console.error("Errore durante la creazione automatica del database:", error);
        toast.error("Errore imprevisto durante la creazione automatica del database");
      }
    };
    createDatabaseAutomatically();
  }, []);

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
            ⚙️ Configurazione Sistema
          </h1>
        </div>

        <div className="grid gap-8 md:grid-cols-1">

  {/* Caricamento Carta Intestata */}
  <Card>
    <CardHeader>
      <CardTitle>📄 Carica Carta Intestata per Assegnazione</CardTitle>
    </CardHeader>
    <CardContent>
      <p className="text-gray-600 dark:text-gray-300 mb-4">
        Carica un file PDF con la carta intestata da utilizzare nei documenti di assegnazione.
      </p>
      <Input
        type="file"
        accept=".pdf"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) {
            const reader = new FileReader();
            reader.onload = () => {
              localStorage.setItem('assignmentLetterheadPDF', reader.result as string);
              toast.success("Carta intestata caricata con successo");
            };
            reader.readAsDataURL(file);
          }
        }}
      />
    </CardContent>
  </Card>

{/* Caricamento Carta Intestata per Restituzione */}
<Card>
  <CardHeader>
    <CardTitle>📄 Carica Carta Intestata per Restituzione</CardTitle>
  </CardHeader>
  <CardContent>
    <p className="text-gray-600 dark:text-gray-300 mb-4">
      Carica un file PDF con la carta intestata da utilizzare nei documenti di restituzione.
    </p>
    <Input
      type="file"
      accept=".pdf"
      onChange={(e) => {
        const file = e.target.files?.[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = () => {
            localStorage.setItem('returnLetterheadPDF', reader.result as string);
            toast.success("Carta intestata per restituzione caricata con successo");
          };
          reader.readAsDataURL(file);
        }
      }}
    />
  </CardContent>
</Card>
          {/* Configurazione testi PDF */}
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
                Modifica il testi che appare nei PDF di restituzione.
              </p>
              <Textarea
                value={returnText}
                onChange={(e) => setReturnText(e.target.value)}
                className="min-h-[300px] font-mono text-sm"
              />
            </CardContent>
          </Card>

          {/* Configurazione Database */}
          <Card>
            <CardHeader>
              <CardTitle>🗄️ Configurazione Database</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label>Fonte Dati</Label>
                <select
                  className="w-full p-2 border rounded-md bg-white dark:bg-gray-700 text-sm h-10 mt-1"
                  value={dbConfig.dbType}
                  onChange={(e) => setDbConfig({...dbConfig, dbType: e.target.value})}
                >
                  <option value="local">Locale (Browser)</option>
                  <option value="mysql">MySQL</option>
                  <option value="postgres">PostgreSQL</option>
                  <option value="sqlserver">SQL Server</option>
                  <option value="json">JSON File</option>
                </select>
                <p className="text-xs text-gray-500 mt-1">Scegli la fonte dati per il sistema</p>
              </div>
              <div>
                <Label>Lista Item DB</Label>
                <Textarea
                  placeholder="ID e dettagli degli item del database"
                  value={dbConfig.connection.items}
                  readOnly
                  className="mt-1 font-mono text-sm"
                  rows={5}
                />
              </div>

              {dbConfig.dbType !== 'local' && dbConfig.dbType !== 'json' && (
                <div className="space-y-4">
                  <div>
                    <Label>Host</Label>
                    <Input
                      type="text"
                      placeholder="localhost"
                      value={dbConfig.connection.host}
                      onChange={(e) => setDbConfig({
                        ...dbConfig,
                        connection: {...dbConfig.connection, host: e.target.value}
                      })}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label>Porta</Label>
                    <Input
                      type="text"
                      placeholder={dbConfig.dbType === 'postgres' ? "5432" : "3306"}
                      value={dbConfig.connection.port}
                      onChange={(e) => setDbConfig({
                        ...dbConfig,
                        connection: {...dbConfig.connection, port: e.target.value}
                      })}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label>Nome Database</Label>
                    <Input
                      type="text"
                      placeholder="nome_database"
                      value={dbConfig.connection.database}
                      onChange={(e) => setDbConfig({
                        ...dbConfig,
                        connection: {...dbConfig.connection, database: e.target.value}
                      })}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label>Username</Label>
                    <Input
                      type="text"
                      placeholder="username"
                      value={dbConfig.connection.username}
                      onChange={(e) => setDbConfig({
                        ...dbConfig,
                        connection: {...dbConfig.connection, username: e.target.value}
                      })}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label>Password</Label>
                    <Input
                      type="password"
                      placeholder="password"
                      value={dbConfig.connection.password}
                      onChange={(e) => setDbConfig({
                        ...dbConfig,
                        connection: {...dbConfig.connection, password: e.target.value}
                      })}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label>Stringa di Connessione (opzionale)</Label>
                    <Textarea
                      placeholder={`mysql://user:password@localhost:3306/database\noppure\npostgresql://user:password@localhost:5432/database`}
                      value={dbConfig.connection.connectionString}
                      onChange={(e) => setDbConfig({
                        ...dbConfig,
                        connection: {...dbConfig.connection, connectionString: e.target.value}
                      })}
                      className="mt-1 font-mono text-sm"
                      rows={3}
                    />
                  </div>
                </div>
              )}

              {dbConfig.dbType === 'json' && (
                <div className="space-y-4">
                  <div>
                    <Label>Percorso File JSON</Label>
                    <Input
                      type="text"
                      placeholder="/backup/dati.json"
                      value={dbConfig.jsonBackup.path}
                      onChange={(e) => setDbConfig({
                        ...dbConfig,
                        jsonBackup: {...dbConfig.jsonBackup, path: e.target.value}
                      })}
                      className="mt-1"
                    />
                  </div>
                  <div className="flex items-center gap-4">
                    <Label>Backup Automatico</Label>
                    <input
                      type="checkbox"
                      checked={dbConfig.jsonBackup.autoExport}
                      onChange={(e) => setDbConfig({
                        ...dbConfig,
                        jsonBackup: {...dbConfig.jsonBackup, autoExport: e.target.checked}
                      })}
                      className="h-5 w-5 rounded"
                    />
                    <span className="text-sm text-gray-600 dark:text-gray-300">
                      {dbConfig.jsonBackup.autoExport ? 'Attivato' : 'Disattivato'}
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Label>Includi Media</Label>
                    <input
                      type="checkbox"
                      checked={dbConfig.jsonBackup.includeMedia}
                      onChange={(e) => setDbConfig({
                        ...dbConfig,
                        jsonBackup: {...dbConfig.jsonBackup, includeMedia: e.target.checked}
                      })}
                      className="h-5 w-5 rounded"
                    />
                    <span className="text-sm text-gray-600 dark:text-gray-300">
                      Includi allegati e file
                    </span>
                  </div>
                </div>
              )}

              <div className="flex gap-4 pt-4">
                <Button
                  variant="outline"
                  onClick={() => {
                    // Test connessione
                    if (dbConfig.dbType === 'local') {
                      toast.success("Connessione locale attiva");
                    } else if (dbConfig.dbType === 'json') {
                      toast.success("Modalità file JSON abilitata");
                    } else {
                      if (!dbConfig.connection.host || !dbConfig.connection.username || !dbConfig.connection.password) {
                        toast.error("Completa tutti i campi di connessione");
                        return;
                      }
                      try {
                        const testConnection = async () => {
                          const response = await fetch("http://localhost:8081/", { method: "GET" });
                          if (response.ok) {
                            toast.success("Connessione al database riuscita");
                          } else {
                            toast.error("Errore nella connessione al database");
                          }
                        };
                        testConnection();
                      } catch (error) {
                        console.error("Errore durante il test di connessione:", error);
                        toast.error("Errore imprevisto durante il test di connessione");
                      }
                    }
                  }}
                >
                  🧪 Test Connessione
                </Button>
                <Button
                  variant="outline"
                  onClick={async () => {
                    try {
                      const response = await fetch("/api/create-db", { method: "POST" });
                      if (response.ok) {
                        toast.success("Database e tabelle creati con successo");
                      } else {
                        toast.error("Errore durante la creazione del database");
                      }
                    } catch (error) {
                      console.error("Errore durante la creazione del database:", error);
                      toast.error("Errore imprevisto durante la creazione del database");
                    }
                  }}
                >
                  🗄️ Crea DB
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    // Simulazione esportazione dati
                    const data = localStorage.getItem('riccaItDataList');
                    if (data) {
                      const blob = new Blob([data], { type: 'application/json' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `backup_${new Date().toISOString().split('T')[0]}.json`;
                      a.click();
                      URL.revokeObjectURL(url);
                      toast.success("Backup esportato con successo");
                    } else {
                      toast.error("Nessun dato da esportare");
                    }
                  }}
                >
                  📥 Esporta Dati
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    // Simulazione importazione dati
                    const input = document.createElement('input');
                    input.type = 'file';
                    input.accept = '.json,.csv';
                    input.onchange = (e: any) => {
                      const file = e.target.files[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onload = (e) => {
                          try {
                            const content = e.target?.result as string;
                            const parsed = JSON.parse(content);
                            if (Array.isArray(parsed)) {
                              localStorage.setItem('riccaItDataList', content);
                              toast.success("Dati importati con successo");
                            } else {
                              throw new Error("Formato dati non valido");
                            }
                          } catch (error) {
                            toast.error("Errore nell'importazione dei dati");
                          }
                        };
                        reader.readAsText(file);
                      }
                    };
                    input.click();
                  }}
                >
                  📤 Importa Dati
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end space-x-4 pt-4">
            <Button
              variant="outline"
              onClick={() => navigate("/")}
              className="bg-blue-500 hover:bg-blue-600 text-white"
            >
              ← Annulla
            </Button>
            <Button
              variant="outline"
              onClick={handleSave}
              className="bg-green-500 hover:bg-green-600 text-white"
            >
              Salva Configurazioni
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Settings;
