-- MySQL Database Schema for Settings Page

CREATE TABLE db_config (
    id INT AUTO_INCREMENT PRIMARY KEY,
    db_type ENUM('local', 'mysql', 'postgres', 'sqlserver', 'json') NOT NULL,
    backup_path VARCHAR(255),
    auto_backup BOOLEAN DEFAULT TRUE,
    backup_interval ENUM('daily', 'weekly', 'monthly') DEFAULT 'daily',
    host VARCHAR(255),
    port INT,
    username VARCHAR(255),
    password VARCHAR(255),
    database_name VARCHAR(255),
    connection_string TEXT,
    json_backup_path VARCHAR(255),
    json_include_media BOOLEAN DEFAULT FALSE,
    json_auto_export BOOLEAN DEFAULT TRUE
);

CREATE TABLE pdf_texts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    type ENUM('assignment', 'return') NOT NULL,
    content TEXT NOT NULL
);

CREATE TABLE asset_requests (
    id INT AUTO_INCREMENT PRIMARY KEY,
    numero_richiesta VARCHAR(255) NOT NULL,
    nome VARCHAR(255) NOT NULL,
    sede VARCHAR(255),
    area VARCHAR(255),
    note TEXT,
    data DATE NOT NULL
);

CREATE TABLE assets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    request_id INT NOT NULL,
    categoria VARCHAR(255),
    seriale VARCHAR(255),
    modello VARCHAR(255),
    stato ENUM('nuovo', 'vecchio'),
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
    numero_fattura VARCHAR(255),
    FOREIGN KEY (request_id) REFERENCES asset_requests(id) ON DELETE CASCADE
);
