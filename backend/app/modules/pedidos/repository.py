from datetime import datetime

from sqlmodel import func, select

from app.core.base_repository import BaseRepository
from app.modules.pedidos.models import Pedido


class PedidoRepository(BaseRepository[Pedido]):
    def __init__(self, session):
        super().__init__(session, Pedido)

    def list_by_usuario(
        self, usuario_id: int | None, skip: int = 0, limit: int = 20, estado: str | None = None
    ) -> tuple[int, list[Pedido]]:
        filtros = []
        if usuario_id is not None:
            filtros.append(Pedido.usuario_id == usuario_id)
        if estado is not None:
            filtros.append(Pedido.estado == estado)

        total = self.session.exec(select(func.count()).select_from(Pedido).where(*filtros)).one()
        consulta = select(Pedido).where(*filtros).order_by(Pedido.id.desc()).offset(skip).limit(limit)
        return total, list(self.session.exec(consulta).all())

    def count_by_estado(self) -> dict[str, int]:
        filas = self.session.exec(select(Pedido.estado, func.count()).group_by(Pedido.estado)).all()
        return {estado: cantidad for estado, cantidad in filas}

    def count_desde(self, desde: datetime) -> int:
        return self.session.exec(select(func.count()).select_from(Pedido).where(Pedido.created_at >= desde)).one()

    def ingresos_entregados(self) -> float:
        total = self.session.exec(select(func.sum(Pedido.total)).where(Pedido.estado == "ENTREGADO")).one()
        return float(total or 0)


