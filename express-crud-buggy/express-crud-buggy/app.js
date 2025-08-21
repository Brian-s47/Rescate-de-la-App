// Zona de importacion de modulos 
import express from "express";
import usersRouter from './src/routes/users.routes.js'; 


// Inicializacion de App con express
const app = express()

// Middlewares de interpretacion de JSON
app.use(express.json())

// EndPoint de conexion con la API
app.get("/api", (req, res) => {
  res.status(200).send("API corriendo correctamente");
});

// Rutas de usuarios
app.use("/api", usersRouter);


// Exportaciond de APP
export default app;

// Semilla de datos para db
let users = [
  { id: 1, name: 'Ana', email: 'ana@example.com' },
  { id: 2, name: 'Luis', email: 'luis@example.com' }
]

// Documentacion "swagger"
app.get('/docs', (req, res) => {
  res.sendFile(__dirname + '/swagger.json')
})

