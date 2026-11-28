from sqlmodel import Session, SQLModel, create_engine

from app.core.config import settings

connect_args = {"check_same_thread": False} if settings.DATABASE_URL.startswith("sqlite") else {}

engine = create_engine(settings.DATABASE_URL, echo=False, connect_args=connect_args)


def create_all_tables() -> None:
    from app.modules.usuarios import models as _usuarios
    from app.modules.categorias import models as _categorias
    from app.modules.productos import models as _productos
    from app.modules.pedidos import models as _pedidos

    SQLModel.metadata.create_all(engine)


def session_factory() -> Session:
    return Session(engine)
