const db = require('../db');
module.exports = (table, fields) => ({
  async list(){ const [rows]=await db.query(`SELECT * FROM ${table}`); return rows; },
  async get(id){ const [rows]=await db.execute(`SELECT * FROM ${table} WHERE id=?`,[id]); return rows[0]; },
  async create(data){ const [r]=await db.execute(`INSERT INTO ${table} (${fields.join(',')}) VALUES (${fields.map(()=>'?').join(',')})`,fields.map(f=>data[f])); return this.get(r.insertId); },
  async update(id,data){ await db.execute(`UPDATE ${table} SET ${fields.map(f=>f+'=?').join(',')} WHERE id=?`,[...fields.map(f=>data[f]),id]); return this.get(id); },
  async remove(id){ const [r]=await db.execute(`DELETE FROM ${table} WHERE id=?`,[id]); return r.affectedRows>0; }
});
