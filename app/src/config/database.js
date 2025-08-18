import mysql from 'mysql2/promise'
import dotenv from 'dotenv'
dotenv.config()

const pool = mysql.createConnection({
    host: process.env.DB_HOST ,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    waitForConnections:true,
    timezone:'Z'  
})

export const query = async (sql, params) =>{
    const [rows] = await pool.query(sql,params)
    return rows
}

export default pool