import { query } from "../config/database.js";
export default class User {

  static async findByUsername(username){
     if (!username) {
      throw new Error("Username is required");
    }
    const [rows] = await query('SELECT * FROM users WHERE username = ? LIMIT 1',[username])
    return rows.length ? rows[0] : null

  }

  static async findByEmail(email){
    if(!email){
        throw new Error('Email is required')
    }
    const [rows] = await query('SELECT * FROM users WHERE email = ?',[email])

    return rows.length ? rows[0] : null
  }
}    