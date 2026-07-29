package services

import (
	"context"
	"errors"

	"Hexagonal/internal/core/domain"
	"Hexagonal/internal/core/ports"

	"golang.org/x/crypto/bcrypt"
)

type usuarioService struct {
	repo ports.UsuarioRepository
}

func NuevoUsuarioService(repo ports.UsuarioRepository) ports.UsuarioService {
	return &usuarioService{repo: repo}
}

func (s *usuarioService) Login(ctx context.Context, identificador, contrasena string) (*domain.Usuario, error) {
	usr, err := s.repo.ObtenerPorUsuario(ctx, identificador)
	if err != nil {
		return nil, errors.New("El usuario o la contraseña son incorrectos")
	}

	// Compara la contraseña en texto plano contra usr.Password
	err = bcrypt.CompareHashAndPassword([]byte(usr.Password), []byte(contrasena))
	if err != nil {
		return nil, errors.New("El usuario o la contraseña son incorrectos")
	}

	return usr, nil
}

func (s *usuarioService) Registro(ctx context.Context, usr domain.Usuario) error {
	existe, err := s.repo.ExisteUsuarioOCedula(ctx, usr.Email, usr.NumeroDocumento)
	if err != nil {
		return err
	}
	if existe {
		return errors.New("El correo electrónico o número de documento ya está registrado")
	}

	hash, err := bcrypt.GenerateFromPassword([]byte(usr.Password), bcrypt.DefaultCost)
	if err != nil {
		return errors.New("Error al encriptar la contraseña")
	}
	usr.Password = string(hash)

	if usr.Rol == "" {
		usr.Rol = "jugador"
	}
	if usr.Estado == "" {
		usr.Estado = "ACTIVO"
	}
	if usr.TipoDocumento == "" {
		usr.TipoDocumento = "CC"
	}

	return s.repo.Crear(ctx, usr)
}

func (s *usuarioService) ConfirmarClave(ctx context.Context, documento, contrasena string) (bool, error) {
	usr, err := s.repo.ObtenerPorCedula(ctx, documento)
	if err != nil {
		return false, errors.New("usuario no encontrado")
	}

	err = bcrypt.CompareHashAndPassword([]byte(usr.Password), []byte(contrasena))
	if err != nil {
		return false, errors.New("La contraseña es incorrecta")
	}

	return true, nil
}
