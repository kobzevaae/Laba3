import sqlite3 from 'sqlite3';

import type StudensInterface from '@/types/StudensInterface';

sqlite3.verbose();

export const getStudenssDb = async (): Promise<StudensInterface[]> => {
  const db = new sqlite3.Database(process.env.DB ?? './db/vki-web.db');

  const studens = await new Promise((resolve, reject) => {
    const sql = 'SELECT * FROM class';
    db.all(sql, [], (err, rows) => {
      if (err) {
        reject(err);
        db.close();
        return;
      }
      resolve(rows);
      db.close();
    });
  });

  return studens as StudensInterface[];
};
