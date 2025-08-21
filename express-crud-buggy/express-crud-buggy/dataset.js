// dataset.js (ESM) — testdb seeds (usuarios)
// Ejecuta: node dataset.js
// Requiere en .env: DB_URI, DB_NAME

import { MongoClient } from "mongodb";
import "dotenv/config";

// ========= Config =========
const uri = process.env.DB_URI;
const dbName = process.env.DB_NAME || "testdb";
if (!uri) throw new Error("Falta DB_URI en .env");

// Normalización básica (emails/strings claves)
const norm = (s) => (s ?? "").toString().trim().toLowerCase();

// ========= Datos de prueba (realistas) =========

// 1) Usuarios (email único)
const USERS = [
    { id: 1, name: 'Ana', email: 'ana@example.com' },
    { id: 2, name: 'Luis', email: 'luis@example.com' }
];

// ========= Seed principal =========
async function seed() {

  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db(dbName);

  const Users = db.collection("users");


  // Índices (crear si no existen)
  await Users.createIndex(
    { email: 1 },
    { unique: true, collation: { locale: "es", strength: 2 } }
  );
  // 1) Upsert Usuarios
  const userIdByEmail = new Map();
  for (const u of USERS) {
    const email = norm(u.email);

    const resUser = await Users.findOneAndUpdate(
      { email },
      {
        $set: { nombre: u.nombre.trim(), email, updatedAt: now },
        $setOnInsert: { createdAt: now },
      },
      { upsert: true, returnDocument: "after", collation: { locale: "es", strength: 2 } }
    );

    const userDoc = resUser?.value || (await Users.findOne({ email }, { collation: { locale: "es", strength: 2 } }));
    if (!userDoc) throw new Error(`No se pudo upsert el usuario: "${email}"`);
    userIdByEmail.set(email, userDoc._id);
  }
    // Lectura posterior para confirmar que el doc existe
    const doc = await Tareas.findOne(filter);
    if (!doc) {
      throw new Error(`No se pudo upsert la tarea (lectura fallida): "${t.titulo}"`);
    }

    tasksUpserted += 1;
  }

  // 4) Resumen
  const [uCount] = await Promise.all([
    Users.countDocuments(),
  ]);

  console.log("✅ Seed completado");
  console.table({
    "Usuarios (total)": uCount,
  });

  await client.close();

// Ejecutar
seed().catch((err) => {
  console.error("❌ Error en seed:", err);
  process.exit(1);
});
