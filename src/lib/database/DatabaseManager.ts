export interface DatabaseConfig {
  type: 'local' | 'mysql' | 'postgres' | 'sqlserver' | 'json';
  host?: string;
  port?: string;
  username?: string;
  password?: string;
  database?: string;
  connectionString?: string;
  path?: string;
}

export interface DatabaseInterface {
  connect(): Promise<boolean>;
  disconnect(): Promise<void>;
  getData(): Promise<any[]>;
  saveData(data: any[]): Promise<void>;
  testConnection(): Promise<boolean>;
}

export class DatabaseManager {
  private driver: DatabaseInterface | null = null;
  private config: DatabaseConfig;

  constructor(config: DatabaseConfig) {
    this.config = config;
  }

  async initialize(): Promise<boolean> {
    try {
      this.driver = await this.createDriver();
      return await this.driver.connect();
    } catch (error) {
      console.error('Errore inizializzazione database:', error);
      return false;
    }
  }

  async disconnect(): Promise<void> {
    if (this.driver) {
      await this.driver.disconnect();
    }
  }

  async getData(): Promise<any[]> {
    if (!this.driver) {
      throw new Error('Database non inizializzato');
    }
    return await this.driver.getData();
  }

  async saveData(data: any[]): Promise<void> {
    if (!this.driver) {
      throw new Error('Database non inizializzato');
    }
    await this.driver.saveData(data);
  }

  async testConnection(): Promise<boolean> {
    if (!this.driver) {
      return false;
    }
    return await this.driver.testConnection();
  }

  private async createDriver(): Promise<DatabaseInterface> {
    const { type } = this.config;
    
    switch (type) {
      case 'local':
        const { LocalDriver } = await import('./drivers/LocalDriver');
        return new LocalDriver(this.config);
        
      case 'json':
        const { JsonDriver } = await import('./drivers/JsonDriver');
        return new JsonDriver(this.config);
        
      case 'mysql':
        const { MysqlDriver } = await import('./drivers/MysqlDriver');
        return new MysqlDriver(this.config);
        
      case 'postgres':
      case 'sqlserver':
        // Per ora usiamo lo stesso driver di MySQL come base
        // In produzione avrebbero driver specifici
        const { MysqlDriver: PostgresDriver } = await import('./drivers/MysqlDriver');
        return new PostgresDriver(this.config);
        
      default:
        throw new Error(`Tipo di database non supportato: ${type}`);
    }
  }
}