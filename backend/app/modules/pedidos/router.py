from typing import Annotated, Optional

from fastapi import APIRouter, Depends, HTTPException, Path, Query, status

from app.core.deps import SoloAdmin, UsuarioActivo
from app.modules.pedidos.schemas import (
    CambioEstado,
    EstadoPedido,
    PedidoCreate,
    PedidoRead,
    PedidosPaginados,
    ResumenPedidos,
)
from app.modules.pedidos.service import (
    PedidoAjeno,
    PedidoNoEncontrado,
    PedidoService,
    ProductoNoEncontrado,
    ReglaDeNegocio,
)
from app.modules.pedidos.unit_of_work import PedidoUnitOfWork

router = APIRouter(prefix="/pedidos", tags=["pedidos"])


def get_pedido_service() -> PedidoService:
    return PedidoService(PedidoUnitOfWork())


Servicio = Annotated[PedidoService, Depends(get_pedido_service)]


def _traducir(error: Exception) -> HTTPException:
    if isinstance(error, PedidoNoEncontrado):
        return HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Pedido no encontrado")
    if isinstance(error, ProductoNoEncontrado):
        return HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=f"Producto {error.args[0]} no encontrado")
    if isinstance(error, PedidoAjeno):
        return HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="El pedido pertenece a otro usuario")
    return HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(error))


ERRORES_DE_DOMINIO = (PedidoNoEncontrado, ProductoNoEncontrado, PedidoAjeno, ReglaDeNegocio)


@router.post("", response_model=PedidoRead, status_code=status.HTTP_201_CREATED)
def crear_pedido(data: PedidoCreate, usuario: UsuarioActivo, service: Servicio):
    try:
        return service.crear(data, usuario.id)
    except ERRORES_DE_DOMINIO as e:
        raise _traducir(e)


@router.get("", response_model=PedidosPaginados)
def listar_pedidos(
    usuario: UsuarioActivo,
    service: Servicio,
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    estado: Optional[EstadoPedido] = None,
):
    return service.listar(usuario, skip, limit, estado)


@router.get("/resumen", response_model=ResumenPedidos)
def resumen_pedidos(_admin: SoloAdmin, service: Servicio):
    return service.resumen()


@router.get("/{pedido_id}", response_model=PedidoRead)
def detalle_pedido(usuario: UsuarioActivo, service: Servicio, pedido_id: int = Path(gt=0)):
    try:
        return service.obtener(pedido_id, usuario)
    except ERRORES_DE_DOMINIO as e:
        raise _traducir(e)


@router.patch("/{pedido_id}/estado", response_model=PedidoRead)
def cambiar_estado(data: CambioEstado, _admin: SoloAdmin, service: Servicio, pedido_id: int = Path(gt=0)):
    try:
        return service.cambiar_estado(pedido_id, data.estado)
    except ERRORES_DE_DOMINIO as e:
        raise _traducir(e)


@router.patch("/{pedido_id}/cancelar", response_model=PedidoRead)
def cancelar_pedido(usuario: UsuarioActivo, service: Servicio, pedido_id: int = Path(gt=0)):
    try:
        return service.cancelar(pedido_id, usuario)
    except ERRORES_DE_DOMINIO as e:
        raise _traducir(e)
