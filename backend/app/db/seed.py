from sqlmodel import Session, select

from app.core.database import create_all_tables, engine
from app.core.security import hash_password
from app.modules.categorias.models import Categoria
from app.modules.productos.models import Producto
from app.modules.usuarios.models import Usuario


def imagen(texto: str) -> str:
    return f"https://placehold.co/600x400/2f5d43/f6f4ef?text={texto.replace(' ', '+')}"


USUARIOS = [
    {"username": "admin", "full_name": "Administrador", "email": "admin@casadepastas.com",
     "password": "Admin1234!", "role": "admin"},
    {"username": "cliente", "full_name": "Cliente de Prueba", "email": "cliente@casadepastas.com",
     "password": "Cliente1234!", "role": "user"},
]

CATEGORIAS = [
    ("Pastas rellenas", "Ravioles, sorrentinos y capelettis con rellenos de la casa"),
    ("Pastas frescas", "Tallarines, ñoquis y fideos elaborados en el día"),
    ("Salsas", "Salsas caseras para acompañar"),
    ("Postres", "Dulces para terminar la comida"),
]

PRODUCTOS = [
    ("Pastas rellenas", "Ravioles de ricota y espinaca", "Caja de 24 unidades", 7200, 25),
    ("Pastas rellenas", "Sorrentinos de jamón y queso", "Caja de 12 unidades", 7800, 20),
    ("Pastas rellenas", "Capelettis de pollo", "Bandeja de 500 g", 6900, 15),
    ("Pastas frescas", "Tallarines al huevo", "Porción de 500 g", 4500, 30),
    ("Pastas frescas", "Ñoquis de papa", "Porción de 500 g", 4200, 30),
    ("Pastas frescas", "Fettuccine de espinaca", "Porción de 500 g", 4800, 18),
    ("Salsas", "Salsa bolognesa", "Frasco de 400 g", 3500, 40),
    ("Salsas", "Salsa cuatro quesos", "Frasco de 400 g", 3900, 25),
    ("Salsas", "Pesto de albahaca", "Frasco de 200 g", 3200, 20),
    ("Postres", "Tiramisú", "Porción individual", 3000, 12),
]


def run() -> None:
    print("=== Seed Food Store ===")
    create_all_tables()

    with Session(engine) as session:
        for datos in USUARIOS:
            if session.exec(select(Usuario).where(Usuario.username == datos["username"])).first() is None:
                session.add(Usuario(
                    username=datos["username"],
                    full_name=datos["full_name"],
                    email=datos["email"],
                    hashed_password=hash_password(datos["password"]),
                    role=datos["role"],
                ))
                print(f"  [+] Usuario {datos['username']} / {datos['password']} ({datos['role']})")

        categorias: dict[str, Categoria] = {}
        for nombre, descripcion in CATEGORIAS:
            categoria = session.exec(select(Categoria).where(Categoria.nombre == nombre)).first()
            if categoria is None:
                categoria = Categoria(nombre=nombre, descripcion=descripcion)
                session.add(categoria)
                session.flush()
                print(f"  [+] Categoría {nombre}")
            categorias[nombre] = categoria

        for nombre_categoria, nombre, descripcion, precio, stock in PRODUCTOS:
            if session.exec(select(Producto).where(Producto.nombre == nombre)).first() is None:
                session.add(Producto(
                    categoria_id=categorias[nombre_categoria].id,
                    nombre=nombre,
                    descripcion=descripcion,
                    precio_base=precio,
                    imagen_url=imagen(nombre),
                    stock=stock,
                ))
                print(f"  [+] Producto {nombre} (stock {stock})")

        session.commit()
    print("Seed terminado.")


if __name__ == "__main__":
    run()
