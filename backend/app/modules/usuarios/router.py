from typing import Annotated

from fastapi import APIRouter, Depends, Path

from app.core.deps import SoloAdmin, get_usuario_service
from app.modules.usuarios.schemas import UserPublic
from app.modules.usuarios.service import UsuarioService

router = APIRouter(prefix="/admin/usuarios", tags=["usuarios"])

Servicio = Annotated[UsuarioService, Depends(get_usuario_service)]


@router.get("", response_model=list[UserPublic])
def listar_usuarios(_admin: SoloAdmin, service: Servicio):
    return service.listar()


@router.post("/{usuario_id}/activar", response_model=UserPublic)
def activar_usuario(admin: SoloAdmin, service: Servicio, usuario_id: int = Path(gt=0)):
    return service.cambiar_estado(usuario_id, disabled=False, actor_id=admin.id)


@router.post("/{usuario_id}/desactivar", response_model=UserPublic)
def desactivar_usuario(admin: SoloAdmin, service: Servicio, usuario_id: int = Path(gt=0)):
    return service.cambiar_estado(usuario_id, disabled=True, actor_id=admin.id)
