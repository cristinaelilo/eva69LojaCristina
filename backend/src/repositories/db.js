const { DatabaseSync } = require('node:sqlite');
const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../../database/reservas.db');
const schemaPath = path.join(__dirname, '../../database/schema.sql');

const db = new DatabaseSync(dbPath);
db.exec(fs.readFileSync(schemaPath, 'utf8'));

module.exports = db;