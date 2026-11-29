# 4 Ways to Run MySQL Queries (Quick Revision Notes)

1. **MySQL CLI (Terminal / Command Prompt):**
   * **Start:** `mysql -u root -p` (Enter password)
   * **Run Query:** `USE orbit_app; SHOW TABLES;`
   * **Cancel Mistake:** `\c`

2. **MySQL Workbench (GUI Visual Tool):**
   * **Steps:** Open Workbench → Click Local Instance → Write query in SQL Editor tab → Press `Ctrl + Enter` (or ⚡ icon) to execute.

3. **Node.js Backend (`mysql2` Package in VS Code):**
   * **Setup:** `npm init -y && npm i mysql2`
   * **Code (`index.js`):**
     ```js
     const mysql = require("mysql2");
     const connection = mysql.createConnection({ host: "localhost", user: "root", database: "orbit_app", password: "your_password" });
     connection.query("SHOW TABLES", (err, result) => { if (err) throw err; console.log(result); connection.end(); });
     ```
   * **Run:** `node index.js`

4. **SQL Script File (`schema.sql` via Terminal):**
   * **Create file (`schema.sql`):** Write all queries inside (e.g., `CREATE TABLE users (id INT PRIMARY KEY, name VARCHAR(50));`)
   * **Run directly from terminal:** `mysql -u root -p orbit_app < schema.sql`
   * **Or inside `mysql>` CLI:** `SOURCE path/to/schema.sql;`