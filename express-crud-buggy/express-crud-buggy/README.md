# Buggy Express CRUD (for refactor to MVC)

Este proyecto está **intencionalmente mal diseñado** para un taller.
- No usa MVC.
- No usa MongoDB (solo un arreglo en memoria).
- Rutas y controladores mezclados.
- Códigos de estado incorrectos.
- Swagger mal configurado (sirve JSON crudo en /docs).
- `package.json` con versión no semántica y main incorrecto.
- Config de Mongo en `db.js` incompleta y no usada.

Arranque rápido (si logras):
```bash
npm install
node app.js
```
