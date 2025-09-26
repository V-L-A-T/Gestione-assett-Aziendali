import { DatabaseInterface, DatabaseConfig } from "../DatabaseManager";

export class LocalDriver implements DatabaseInterface {
  private config: DatabaseConfig;

  constructor(config: DatabaseConfig) {
    this.config = config;
  }

  async connect(): Promise<boolean> {
    try {
      // Verifica che localStorage sia disponibile
      const test = '__storage_test__';
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch (e) {
      console.error('LocalStorage non disponibile:', e);
      return false;
    }
  }

  async disconnect(): Promise<void> {
    // Nessuna operazione necessaria per localStorage
    return;
  }

  async getData(): Promise<any[]> {
    try {
      const data = localStorage.getItem('riccaItDataList');
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Errore lettura dati locali:', error);
      return [];
    }
  }

  async saveData(data: any[]): Promise<void> {
    try {
      localStorage.setItem('riccaItDataList', JSON.stringify(data));
    } catch (error) {
      console.error('Errore salvataggio dati locali:', error);
      throw error;
    }
  }

  async testConnection(): Promise<boolean> {
    return this.connect();
  }
}