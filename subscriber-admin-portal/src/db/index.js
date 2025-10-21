const mysql = require('mysql');
const util = require('util');
require('dotenv').config();

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect((err) => {
    if (err) {
        console.error('Database connection failed: ' + err.stack);
        return;
    }
    console.log('Connected to database.');
});

// Promisify the query function for easier async/await usage
db.query = util.promisify(db.query);

const getSubscribers = async () => {
    const query = 'SELECT username, domain, password FROM subscriber';
    return await db.query(query);
};

const addSubscriber = async (username, domain, password) => {
    const query = 'INSERT INTO subscriber (username, domain, password) VALUES (?, ?, ?)';
    return await db.query(query, [username, domain, password]);
};

const editSubscriber = async (id, username, domain, password) => {
    const query = 'UPDATE subscriber SET username = ?, domain = ?, password = ? WHERE id = ?';
    return await db.query(query, [username, domain, password, id]);
};

const deleteSubscriber = async (id) => {
    const query = 'DELETE FROM subscriber WHERE id = ?';
    return await db.query(query, [id]);
};

module.exports = {
    getSubscribers,
    addSubscriber,
    editSubscriber,
    deleteSubscriber
};