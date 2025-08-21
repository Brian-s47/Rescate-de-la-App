// Zona de importacion de modulos
import { Router } from "express"; // rutas de express
import { validate } from "../middlewares/validate.js";
import { createUserRules, listUsersRules, getUserByIdRules, updateUserRules, deleteUserRules } from "./users.rules.js"; // Modulos valitador express
import { createUser, listUsers, getUserById, updateUser, deleteUser } from "../controllers/users.controller.js"; // Metodos de crear y listar usuarios

// Inicializacion de rutas de express
const router = Router();

// End Points
// GET -> Obtener todos los usuarios
router.get("/users", listUsersRules, validate, listUsers);
// GET -> Obtener un usuario por Id
router.get("/users/:id", getUserByIdRules, validate, getUserById);
// POST -> Crear un usuario
router.post("/users", createUserRules, validate, createUser); 
// PUT -> Actualizar un usuario po Id
router.put("/users/:id", updateUserRules, validate, updateUser);
// DELETE -> Eliminar un usuario por Id
router.delete("/users/:id", deleteUserRules, validate, deleteUser);

// Exportamos todas las turas en routes
export default router;