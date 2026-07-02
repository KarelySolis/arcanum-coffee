from pydantic import BaseModel
from typing import Optional
from src.domain.entities import TipoUsuario


class UsuarioCreateDTO(BaseModel):
    NombreUsuario: str
    Contrasena: str
    TipoUsuario: TipoUsuario


class UsuarioUpdateDTO(BaseModel):
    NombreUsuario: str
    Contrasena: str
    TipoUsuario: TipoUsuario


class UsuarioPatchDTO(BaseModel):
    NombreUsuario: Optional[str] = None
    Contrasena: Optional[str] = None
    TipoUsuario: Optional[TipoUsuario] = None


class UsuarioResponseDTO(BaseModel):
    UsuarioId: int
    NombreUsuario: str
    TipoUsuario: TipoUsuario

    model_config = {"from_attributes": True}
