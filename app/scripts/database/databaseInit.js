// scripts/initDB.js
import mysql from 'mysql2/promise'
import fs from 'fs'
import dotenv from 'dotenv'
dotenv.config()

const initDB = async () => {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      multipleStatements: true,
      timezone:'Z'
    })

    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\``)
    console.log(`✅ Database "${process.env.DB_NAME}" created or already exists`)

    const pool = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      multipleStatements: true,
      timezone:'Z'
    })

    const schema = fs.readFileSync('scripts/database/schema.sql', 'utf-8')
    await pool.query(schema)
    console.log("✅ Tables created ")

    await pool.end()
    await connection.end()
    process.exit(0)
  } catch (error) {
    console.error("❌ Error initializing database:", error)
    process.exit(1)
  }
}

initDB()
