import { DatabaseInterface, DatabaseConfig } from "../DatabaseManager";
import { Client } from "pg";

export class PostgresDriver implements DatabaseInterface {
  private config: DatabaseConfig;
  private connected: boolean = false;

  constructor(config: DatabaseConfig) {
    this.config = config;
  }

  async createDatabaseAndTables(): Promise<void> {
    if (!this.connected) {
      throw new Error('Non connesso al database PostgreSQL');
    }

    const client = new Client({
      host: this.config.host,
      port: parseInt(this.config.port || "5432"),
      user: this.config.username,
      password: this.config.password,
      database: this.config.database,
    });

    await client.connect();

    try {
      const createTablesQuery = `
        CREATE TABLE IF NOT EXISTS asset_requests (
          id SERIAL PRIMARY KEY,
          numero_richiesta VARCHAR(255),
          nome VARCHAR(255),
          sede VARCHAR(255),
          area VARCHAR(255),
          note TEXT,
          data DATE
        );

        CREATE TABLE IF NOT EXISTS assets (
          id SERIAL PRIMARY KEY,
          request_id INT REFERENCES asset_requests(id),
          categoria VARCHAR(255),
          seriale VARCHAR(255),
          modello VARCHAR(255),
          stato VARCHAR(255),
          note TEXT,
          imei1 VARCHAR(255),
          imei2 VARCHAR(255),
          pin VARCHAR(255),
          puk VARCHAR(255),
          iccid VARCHAR(255),
          nmu VARCHAR(255),
          operatore VARCHAR(255),
          ref_riassegnazione VARCHAR(255),
          descrizione TEXT,
          fornitore VARCHAR(255),
          numero_fattura VARCHAR(255)
        );
      `;
      await client.query(createTablesQuery);
    } finally {
      await client.end();
    }
  }

  async connect(): Promise<boolean> {
    if (!this.config.host || !this.config.username || !this.config.password) {
      return false;
    }

    // Simulated connection logic for PostgreSQL
    this.connected = true;
    return true;
  }

  async disconnect(): Promise<void> {
    this.connected = false;
  }

  async getData(): Promise<any[]> {
    if (!this.connected) {
      throw new Error('Non connesso al database PostgreSQL');
    }

    // Simulated data retrieval
    return [];
  }

  async saveData(data: any[]): Promise<void> {
    if (!this.connected) {
      throw new Error('Non connesso al database PostgreSQL');
    }

    const client = new Client({
      host: this.config.host,
      port: parseInt(this.config.port || "5432"),
      user: this.config.username,
      password: this.config.password,
      database: this.config.database,
    });

    await client.connect();

    try {
      const query = `
        INSERT INTO asset_requests (numero_richiesta, nome, sede, area, note, data)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING id
      `;
      const values = [
        data[0].numeroRichiesta,
        data[0].nome,
        data[0].sede,
        data[0].area,
        data[0].note,
        data[0].data,
      ];
      const res = await client.query(query, values);
      const requestId = res.rows[0].id;

      for (const bene of data[0].beni) {
        const assetQuery = `
          INSERT INTO assets (request_id, categoria, seriale, modello, stato, note, imei1, imei2, pin, puk, iccid, nmu, operatore, ref_riassegnazione, descrizione, fornitore, numero_fattura)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17)
        `;
        const assetValues = [
          requestId,
          bene.categoria,
          bene.seriale,
          bene.modello,
          bene.stato,
          bene.note,
          bene.imei1,
          bene.imei2,
          bene.pin,
          bene.puk,
          bene.iccid,
          bene.nmu,
          bene.operatore,
          bene.refRiassegnazione,
          bene.descrizione,
          bene.fornitore,
          bene.numeroFattura,
        ];
        await client.query(assetQuery, assetValues);
      }
    } finally {
      await client.end();
    }
  }

  async testConnection(): Promise<boolean> {
    if (!this.config.host || !this.config.username || !this.config.password) {
      return false;
    }

    // Simulated connection test
    return true;
  }
}
