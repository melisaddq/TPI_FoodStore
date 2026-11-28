from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Path, status

from app.core.deps import require_role
from app.modules.categorias.schemas import CategoriaCreate, CategoriaRead, CategoriaUpdate
from app.modules.categorias.service import CategoriaNoEncontrada, CategoriaService, NombreDuplicado
from app.modules.categorias.unit_of_work import CategoriaUnitOfWork

router = APIRouter(prefix="/categorias", tags=["categorias"])

SOLO_ADMIN = [Depends(require_role(["admin"]))]


def get_categoria_service() -> CategoriaService:
    return CategoriaService(CategoriaUnitOfWork())


Servicio = Annotated[CategoriaService, Depends(get_categoria_service)]


def _no_encontrada() -> HTTPException:
    return HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Categoría no encontrada")


def _duplicada() -> HTTPException:
    return HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Ya existe una categoría con ese nombre")


@router.get("", response_model=list[CategoriaRead])
def listar_categorias(service: Servicio):
    return service.listar()


@router.get("/{categoria_id}", response_model=CategoriaRead)
def detalle_categoria(service: Servicio, categoria_id: int = Path(gt=0)):
    try:
        return service.obtener(categoria_id)
    except CategoriaNoEncontrada:
        raise _no_encontrada()


@router.post("", response_model=CategoriaRead, status_code=status.HTTP_201_CREATED, dependencies=SOLO_ADMIN)
def crear_categoria(data: CategoriaCreate, service: Servicio):
    try:
        return service.crear(data)
    except NombreDuplicado:
        raise _duplicada()


@router.put("/{categoria_id}", response_model=CategoriaRead, dependencies=SOLO_ADMIN)
def actualizar_categoria(data: CategoriaUpdate, service: Servicio, categoria_id: int = Path(gt=0)):
    try:
        return service.actualizar(categoria_id, data)
    except CategoriaNoEncontrada:
        raise _no_encontrada()
    except NombreDuplicado:
        raise _duplicada()


@router.delete("/{categoria_id}", status_code=status.HTTP_204_NO_CONTENT, dependencies=SOLO_ADMIN)
def eliminar_categoria(service: Servicio, categoria_id: int = Path(gt=0)):
    try:
        service.eliminar(categoria_id)
    except CategoriaNoEncontrada:
        raise _no_encontrada()
