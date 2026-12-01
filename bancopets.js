import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('pets_localizados.db');

export async function iniciarBancoPets() {
  await db.execAsync(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      senha TEXT NOT NULL,
      telefone TEXT
    );

    CREATE TABLE IF NOT EXISTS pets_localizados (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      usuario_id INTEGER,
      nome TEXT NOT NULL,
      local TEXT NOT NULL,
      fone TEXT NOT NULL,
      foto_uri TEXT,
      FOREIGN KEY (usuario_id) REFERENCES usuarios (id) ON DELETE SET NULL
    );
  `);

  const colunas = await db.getAllAsync('PRAGMA table_info(pets_localizados);');
  const temUsuarioId = colunas.some((col) => col.name === 'usuario_id');

  if (!temUsuarioId) {
    await db.execAsync('ALTER TABLE pets_localizados ADD COLUMN usuario_id INTEGER;');
  }
}

export async function cadastrarUsuario({ nome, email, senha, telefone }) {
  await iniciarBancoPets();
  const emailLimpo = email.trim().toLowerCase();

  const existente = await db.getFirstAsync(
    'SELECT id FROM usuarios WHERE email = ?;',
    [emailLimpo]
  );

  if (existente) {
    throw new Error('Já existe uma conta cadastrada com este e-mail.');
  }

  const resultado = await db.runAsync(
    'INSERT INTO usuarios (nome, email, senha, telefone) VALUES (?, ?, ?, ?);',
    [nome.trim(), emailLimpo, senha, telefone ? telefone.trim() : null]
  );

  return {
    id: resultado.lastInsertRowId,
    nome: nome.trim(),
    email: emailLimpo,
    telefone: telefone ? telefone.trim() : '',
  };
}

export async function autenticarUsuario({ email, senha }) {
  await iniciarBancoPets();
  const emailLimpo = email.trim().toLowerCase();

  const usuario = await db.getFirstAsync(
    'SELECT id, nome, email, telefone FROM usuarios WHERE email = ? AND senha = ?;',
    [emailLimpo, senha]
  );

  if (!usuario) {
    throw new Error('E-mail ou senha inválidos.');
  }

  return usuario;
}

export async function listarPetsBanco() {
  await iniciarBancoPets();
  return await db.getAllAsync(`
    SELECT
      p.id,
      p.usuario_id,
      p.nome,
      p.local,
      p.fone,
      p.foto_uri,
      u.nome AS autor_nome
    FROM pets_localizados p
    LEFT JOIN usuarios u ON p.usuario_id = u.id
    ORDER BY p.id DESC;
  `);
}

export async function inserirPetBanco({ nome, local, fone, fotoUri, usuarioId = null }) {
  await iniciarBancoPets();
  await db.runAsync(
    'INSERT INTO pets_localizados (usuario_id, nome, local, fone, foto_uri) VALUES (?, ?, ?, ?, ?);',
    [usuarioId, nome, local, fone, fotoUri || null]
  );
}