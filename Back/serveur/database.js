// models/database.js
const { Client } = require('pg');

const client = new Client({
    host: "localhost",
    user: "postgres",
    password: "0701",
    database: "dbinscription",
    port: 5432,
});

client.connect();

module.exports = client;
