CREATE TABLE IF NOT EXISTS users (
    /* Basic information */
    id CHAR(26) PRIMARY KEY NOT NULL,
    username VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(200) UNIQUE NOT NULL,
    password VARCHAR(200) NOT NULL,
    name VARCHAR(200) NOT NULL,

    /* Security */
    role ENUM('user','admin') DEFAULT 'user',
    status ENUM('active','inactive','banned') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    last_login TIMESTAMP NULL,
    token VARCHAR(100) NULL,
    token_expiration TIMESTAMP NULL,

    /* User config */
    profile_picture TEXT NULL,
    language VARCHAR(10) DEFAULT 'en',
    timezone VARCHAR(100) NOT NULL

    /* Access to other users data will be handled in other table as soon as I create that feature 😒 */

)