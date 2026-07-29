package services

import (
	"Hexagonal/internal/core/domain"
	"Hexagonal/internal/core/ports"
	"context"
	"errors"
)

type canchaService struct {
	repo ports.CanchaRepository
}

// NuevoCanchaService crea una instancia del servicio inyectando el repositorio
func NuevoCanchaService(repo ports.CanchaRepository) ports.CanchaService {
	return &canchaService{repo: repo}
}

func (s *canchaService) ListarCanchas(ctx context.Context) ([]domain.Cancha, error) {
	return s.repo.ObtenerTodas(ctx)
}

func (s *canchaService) PublicarCancha(ctx context.Context, cancha domain.Cancha) (string, error) {
	// 💡 Regla de negocio: Validaciones básicas antes de guardar
	if cancha.Nombre == "" {
		return "", errors.New("el nombre del complejo es obligatorio")
	}
	if cancha.PrecioHora <= 0 {
		return "", errors.New("el precio por hora debe ser mayor a 0")
	}

	return s.repo.Crear(ctx, cancha)
}

func (s *canchaService) EditarCancha(ctx context.Context, id string, cancha domain.Cancha) error {
	if id == "" {
		return errors.New("el ID de la cancha es obligatorio para editar")
	}
	return s.repo.Actualizar(ctx, id, cancha)
}

func (s *canchaService) EliminarCancha(ctx context.Context, id string) error {
	if id == "" {
		return errors.New("el ID de la cancha es obligatorio para eliminar")
	}
	return s.repo.Eliminar(ctx, id)
}
