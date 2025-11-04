import mysql from "mysql2/promise";

const pool = mysql.createPool({
    host: 'localhost',
    User: 'liberta',
    password: 'liberta123',
    database: 'API_liberta'
});
export default pool;