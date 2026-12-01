import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('pets_localizados.db');

export async function iniciarBancoPets() {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS pets_localizados (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      local TEXT NOT NULL,
      fone TEXT NOT NULL,
      foto_uri TEXT
    );
  `);
}

export async function listarPetsBanco() {
  await iniciarBancoPets();
  return await db.getAllAsync(
    'SELECT id, nome, local, fone, foto_uri FROM pets_localizados ORDER BY id DESC;'
  );
}

export async function inserirPetBanco({ nome, local, fone, fotoUri }) {
  await iniciarBancoPets();
  await db.runAsync(
    'INSERT INTO pets_localizados (nome, local, fone, foto_uri) VALUES (?, ?, ?, ?);',
    [nome, local, fone, fotoUri || null]
  );
}