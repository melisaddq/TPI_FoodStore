from typing import Annotated, Optional

from fastapi import APIRouter, Depends, HTTPException, Path, Query, status

from app.core.deps import require_role
from app.modules.productos.schemas import (
    ProductoCreate,
    ProductoRead,
    ProductosPaginados,
    ProductoStockUpdate,
    ProductoUpdate,
)
from app.modules.productos.service import CategoriaNoEncontrada, ProductoNoEncontrado, ProductoService
from app.modules.productos.unit_of_work import ProductoUnitOfWork

router = APIRouter(prefix="/productos", tags=["productos"])

SOLO_ADMIN = [Depends(require_role(["admin"]))]


def get_producto_service() -> ProductoService:
    return ProductoService(ProductoUnitOfWork())


Servicio = Annotated[ProductoService, Depends(get_producto_service)]


def _no_encontrado() -> HTTPException:
    return HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Producto no encontrado")


def _categoria_no_encontrada() -> HTTPException:
    return HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="La categoría no existe o está dada de baja")


@router.get("", response_model=ProductosPaginados)
def listar_productos(
    service: Servicio,
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    search: Optional[str] = None,
    categoria_id: Optional[int] = Query(None, gt=0),
    disponible: Optional[bool] = None,
):
    return service.listar(skip, limit, search, categoria_id, disponible)


@router.get("/{producto_id}", response_model=ProductoRead)
def detalle_producto(service: Servicio, producto_id: int = Path(gt=0)):
    try:
        return service.obtener(producto_id)
    except ProductoNoEncontrado:
        raise _no_encontrado()


@router.post("", response_model=ProductoRead, status_code=status.HTTP_201_CREATED, dependencies=SOLO_ADMIN)
def crear_producto(data: ProductoCreate, service: Servicio):
    try:
        return service.crear(data)
    except CategoriaNoEncontrada:
        raise _categoria_no_encontrada()


@router.put("/{producto_id}", response_model=ProductoRead, dependencies=SOLO_ADMIN)
def actualizar_producto(data: ProductoUpdate, service: Servicio, producto_id: int = Path(gt=0)):
    try:
        return service.actualizar(producto_id, data)
    except ProductoNoEncontrado:
        raise _no_encontrado()
    except CategoriaNoEncontrada:
        raise _categoria_no_encontrada()


@router.patch("/{producto_id}/stock", response_model=ProductoRead, dependencies=SOLO_ADMIN)
def actualizar_stock(data: ProductoStockUpdate, service: Servicio, producto_id: int = Path(gt=0)):
    try:
        return service.actualizar_stock(producto_id, data)
    except ProductoNoEncontrado:
        raise _no_encontrado()


@router.delete("/{producto_id}", status_code=status.HTTP_204_NO_CONTENT, dependencies=SOLO_ADMIN)
def eliminar_producto(service: Servicio, producto_id: int = Path(gt=0)):
    try:
        service.eliminar(producto_id)
    except ProductoNoEncontrado:
        raise _no_encontrado()
