// database.js
import SQLite from 'react-native-sqlite-storage';

SQLite.enablePromise(true);

export const getDB = async () => {
  return SQLite.openDatabase({ name: 'chatDB', location: 'default' });
};

export const initDB = async () => {
  const db = await getDB();
  await db.executeSql(`
    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      characterId TEXT,
      sender TEXT,
      message TEXT,
      timestamp TEXT
    );
  `);
};
