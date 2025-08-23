import { query } from "../config/database.js";
import { nanoid } from "nanoid";
import argon2 from "argon2";
import ApiError from "../utils/errors/apiError.js";

export default class User {
  static async create({ username, email, password, name, language, timezone }) {
    if (!username || !email || !password || !name || !timezone) {
      throw new ApiError(
        "MISSING_FIELDS",
        { required: ["username", "email", "password", "name", "timezone"] }
      );
    }
    const existsUser = await this.findByUsername({username})
    if(existsUser){
      throw new ApiError("USERNAME_EXISTS")
    }
    const existEmail = await this.findByEmail({email})
    if(existEmail){
      throw new ApiError("EMAIL_EXISTS")
      
    }

    const id = nanoid(26);
    const hashPswd = await argon2.hash(password);

    const val = [
      id,
      username,
      email,
      hashPswd,
      name,
      language ? language : "en",
      timezone,
    ];

    await query(
      "INSERT INTO users (id, username, email, password, name, language, timezone) VALUES (?,?,?,?,?,?,?)",
      val
    );

    return { id, username, email, name, language, timezone };
  }

  static async findByUsername({ username }) {
    if (!username) {
      throw new ApiError("MISSING_FIELDS", { required: ["username"] });
    }

    const rows = await query(
      "SELECT * FROM users WHERE username = ? LIMIT 1",
      [username]
    );
    if(!rows){
      return null
    }
    return rows.length ? rows[0] : null;
  }

  static async findByEmail({ email }) {
    if (!email) {
      throw new ApiError("MISSING_FIELDS", { required: ["email"] });
    }

    const [rows] = await query(
      "SELECT * FROM users WHERE email = ? LIMIT 1",
      [email]
    );
    if(!rows){
      return null
    }
    return rows.length ? rows[0] : null;
  }
}
