package ports

import (
	"Hexagonal/internal/core/domain"
	"context"
)

type UsuarioRepository interface {
	ObtenerPorUsuario(ctx context.Context, usuario string) (*domain.Usuario, error)
	ObtenerPorCedula(ctx context.Context, cedula string) (*domain.Usuario, error)
	ExisteUsuarioOCedula(ctx context.Context, usuario, cedula string) (bool, error)
	Crear(ctx context.Context, usr domain.Usuario) error
}

type UsuarioService interface {
	Login(ctx context.Context, usuario, contrasena string) (*domain.Usuario, error)
	Registro(ctx context.Context, usr domain.Usuario) error
	ConfirmarClave(ctx context.Context, cedula, contrasena string) (bool, error)
}
