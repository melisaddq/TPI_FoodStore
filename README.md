# Universidad Tecnológica Nacional
## Tecnicatura Universitaria en Programación

### Trabajo Práctico Integrador para la materia Programación IV.

># Food Store - Casa de Pastas
- **Alumna:** Díaz de Quintana, Melisa Magalí

Aplicación web para una casa de pastas: los clientes se registran, recorren el catálogo, arman un carrito y confirman pedidos indicando la dirección de entrega y la forma de pago. El administrador gestiona categorías, productos, stock, pedidos y usuarios desde un panel.

- **Repositorio:** `https://github.com/melisaddq/TPI_FoodStore.git`
- **Video de demostración:** `https://youtu.be/-py0YQjzYuA`

## Tecnologías

- **Backend:** Python 3.11, FastAPI, SQLModel, PostgreSQL, JWT en cookie HttpOnly, Passlib + bcrypt, arquitectura en capas con Unit of Work y Repository.
- **Frontend:** React 19 + TypeScript, Vite, Tailwind CSS 4, TanStack Query, TanStack Form, TanStack Table, React Router, Zustand y Axios.

## Requisitos

- Python 3.11 (SQLModel no funciona con Python 3.14)
- Node.js 20.19 o superior y pnpm 9 o superior
- PostgreSQL 15 o superior

## Backend

Desde la carpeta `backend`:

1. Crear y activar el entorno virtual:

   ```
   py -3.11 -m venv .venv
   .venv\Scripts\activate
   ```

2. Instalar las dependencias:

   ```
   pip install -r requirements.txt
   ```

3. Crear en PostgreSQL una base llamada `foodstore_db`.

4. Copiar `.env.example` como `.env` y completar las variables (ver la tabla).

5. Cargar los datos iniciales:

   ```
   python -m app.db.seed
   ```

6. Levantar el servidor:

   ```
   uvicorn app.main:app --reload
   ```

La API queda en `http://localhost:8000/api/v1`. La documentación está en `http://localhost:8000/docs` y `http://localhost:8000/redoc`.

### Variables de entorno del backend (`backend/.env`)

| Variable | Descripción | Ejemplo |
|---|---|---|
| `DATABASE_URL` | Conexión a la base | `postgresql+psycopg2://postgres:CONTRASEÑA@localhost:5432/foodstore_db` |
| `SECRET_KEY` | Clave para firmar el JWT (mínimo 32 caracteres) | se genera con `python -c "import secrets; print(secrets.token_urlsafe(48))"` |
| `ALGORITHM` | Algoritmo del JWT | `HS256` |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | Duración de la sesión | `30` |
| `FRONTEND_ORIGIN` | Origen permitido por CORS | `http://localhost:5173` |

## Frontend

Desde la carpeta `frontend`, con el backend corriendo:

1. Copiar `.env.example` como `.env`.

2. Instalar, verificar y ejecutar:

   ```
   pnpm install
   pnpm build
   pnpm dev
   ```

La aplicación queda en `http://localhost:5173`.

### Variables de entorno del frontend (`frontend/.env`)

| Variable | Descripción | Ejemplo |
|---|---|---|
| `VITE_API_URL` | URL base de la API | `http://localhost:8000/api/v1` |

## Usuarios del seed

| Usuario | Contraseña | Rol |
|---|---|---|
| `admin` | `Admin1234!` | Administrador |
| `cliente` | `Cliente1234!` | Cliente |

El seed también carga 4 categorías y 10 productos con stock. Se puede ejecutar varias veces sin duplicar datos.

## Estructura

```
backend/
  app/
    core/        configuración, base de datos, seguridad, dependencias, Unit of Work y repositorio base
    modules/     un paquete por dominio: auth, usuarios, categorias, productos y pedidos
    db/seed.py   carga inicial
frontend/
  src/
    features/    un dominio por carpeta: auth, categorias, productos, usuarios y pedidos
    shared/      api, componentes visuales, layout y utilidades
    store/       authStore y cartStore (Zustand)
    routes/      AppRouter y ProtectedRoute
```