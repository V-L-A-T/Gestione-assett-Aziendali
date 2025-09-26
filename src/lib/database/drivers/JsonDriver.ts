import { DatabaseInterface, DatabaseConfig } from "../DatabaseManager";

export class JsonDriver implements DatabaseInterface {
  private config: DatabaseConfig;

  constructor(config: DatabaseConfig) {
    this.config = config;
  }

  async connect(): Promise<boolean> {
    // Simulazione connessione - l'utente dovrà selezionare il file
    return true;
  }

  async disconnect(): Promise<void> {
    // Nessuna operazione necessaria
    return;
  }

  async getData(): Promise<any[]> {
    return new Promise((resolve) => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = '.json';
      input.onchange = (e: any) => {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (e) => {
            try {
              const content = e.target?.result as string;
              const parsed = JSON.parse(content);
              resolve(Array.isArray(parsed) ? parsed : []);
            } catch (error) {
              console.error('Errore parsing JSON:', error);
              resolve([]);
            }
          };
          reader.readAsText(file);
        }
      };
      input.click();
    });
  }

  async saveData(data: any[]): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        const blob = new Blob([JSON.stringify(data, null, 2)], { 
          type: 'application/json' 
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `ricca_it_backup_${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
        resolve();
      } catch (error) {
        reject(error);
      }
    });
  }

  async testConnection(): Promise<boolean> {
    return true;
  }
}