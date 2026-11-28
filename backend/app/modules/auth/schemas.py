from sqlmodel import SQLModel

from app.modules.usuarios.schemas import UserCreate, UserPublic

__all__ = ["UserCreate", "UserPublic", "LoginResponse", "MensajeResponse"]


class LoginResponse(SQLModel):
    message: str


class MensajeResponse(SQLModel):
    message: str
