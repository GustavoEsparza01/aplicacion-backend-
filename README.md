#  API REST — Gestión de Clientes

## Información del Proyecto

| Campo       | Detalle                              |
|-------------|--------------------------------------|
| **Materia** | Aplicaciones con base de datos       |
| **Profesor**| Jesus Alejandro Flores Hernandez     |
| **Equipo**  | Ver sección de integrantes           |
| **Fecha**   | 01-05-26                           |

##  Integrantes del Equipo

| Nombre completo           | Matrícula     |
|---------------------------|---------------|
| [Mauricio Santiago Castillo Dominguez]     | [190895] |
| [Gustavo Adolfo Morales Esparza ]     | [220292] |


>

---

##  Descripción

API REST desarrollada con **Node.js** y **Express** usando módulos ES6.  
Permite realizar operaciones CRUD completas sobre una tabla de **clientes**.

La base de datos se almacena en un archivo JSON (`src/db/data.json`) para facilitar  
el desarrollo sin necesidad de instalar un servidor de base de datos adicional.

---

##  Instalación y ejecución

```bash
# 1. Clonar el repositorio
git clone https://github.com/usuario/proyecto-clientes.git
cd proyecto-clientes

# 2. Instalar dependencias
npm install

# 3. Poblar la base de datos con datos de prueba
npm run seed

# 4. Iniciar el servidor (modo desarrollo con recarga automática)
npm run dev

# 4b. Iniciar el servidor (modo producción)
npm start
```

El servidor corre en: `http://localhost:3000`

---

##  Estructura de la tabla `clientes`

| Campo       | Tipo    | Descripción                        |
|-------------|---------|------------------------------------|
| `id`        | Integer | Identificador único (auto)         |
| `nombre`    | String  | Nombre(s) del cliente              |
| `apellido`  | String  | Apellido(s) del cliente            |
| `correo`    | String  | Correo electrónico (único)         |
| `telefono`  | String  | Número de teléfono                 |
| `direccion` | String  | Dirección completa                 |
| `rfc`       | String  | RFC del cliente                    |
| `activo`    | Boolean | Estado del cliente (true/false)    |
| `createdAt` | String  | Fecha de creación (ISO 8601)       |
| `updatedAt` | String  | Fecha de última actualización      |

---

##  Endpoints de la API

Base URL: `http://localhost:3000/api`

### Clientes

| Método   | Endpoint              | Descripción                         |
|----------|-----------------------|-------------------------------------|
| `GET`    | `/clientes`           | Obtener lista de todos los clientes |
| `GET`    | `/clientes/:id`       | Obtener un cliente por su ID        |
| `POST`   | `/clientes`           | Crear un nuevo cliente              |
| `PUT`    | `/clientes/:id`       | Actualizar todos los datos de un cliente |
| `PATCH`  | `/clientes/:id`       | Actualizar datos parciales de un cliente |
| `DELETE` | `/clientes/:id`       | Eliminar un cliente                 |

---

### Ejemplos de uso

####  Crear cliente (POST)
```http
POST /api/clientes
Content-Type: application/json

{
  "nombre": "Juan",
  "apellido": "García López",
  "correo": "juan.garcia@email.com",
  "telefono": "993-100-2001",
  "direccion": "Av. Paseo Tabasco 1000, Villahermosa",
  "rfc": "GALJ850312AB3"
}
```

####  Obtener todos los clientes (GET)
```http
GET /api/clientes
```

####  Actualizar parcialmente (PATCH)
```http
PATCH /api/clientes/1
Content-Type: application/json

{
  "telefono": "993-200-9999",
  "activo": false
}
```

####  Eliminar cliente (DELETE)
```http
DELETE /api/clientes/3
```

---

##  Estructura del proyecto

```
proyecto-clientes/
├── index.js                        ← Punto de entrada, configuración Express
├── package.json                    ← Dependencias y scripts
├── .gitignore                      ← Archivos excluidos de Git
├── README.md                       ← Este archivo
└── src/
    ├── db/
    │   ├── database.js             ← Módulo de base de datos (JSON)
    │   ├── seed.js                 ← Script para poblar con datos de prueba
    │   └── data.json               ← Archivo de base de datos (generado)
    ├── routes/
    │   └── clientes.routes.js      ← Definición de rutas
    └── controllers/
        └── clientes.controller.js  ← Lógica de negocio (CRUD)
```

---

##  Tecnologías utilizadas

- **Node.js** v18+ — Entorno de ejecución
- **Express** v4 — Framework web
- **ES Modules (ESM)** — Módulos modernos (`import/export`)
- **CORS** — Permite peticiones desde otros orígenes

---

##  Scripts disponibles

| Comando        | Descripción                                    |
|----------------|------------------------------------------------|
| `npm start`    | Inicia el servidor en modo producción          |
| `npm run dev`  | Inicia con `--watch` (recarga al guardar)      |
| `npm run seed` | Limpia y llena la BD con datos de prueba       |


