package ports

import (
	"Hexagonal/internal/core/domain"
	"context"
)

// CanchaRepository define las operaciones de base de datos para Canchas (Puerto Secundario)
type CanchaRepository interface {
	ObtenerTodas(ctx context.Context) ([]domain.Cancha, error)
	Crear(ctx context.Context, cancha domain.Cancha) (string, error)
	Actualizar(ctx context.Context, id string, cancha domain.Cancha) error
	Eliminar(ctx context.Context, id string) error
}

// CanchaService define los casos de uso para Canchas (Puerto Primario)
type CanchaService interface {
	ListarCanchas(ctx context.Context) ([]domain.Cancha, error)
	PublicarCancha(ctx context.Context, cancha domain.Cancha) (string, error)
	EditarCancha(ctx context.Context, id string, cancha domain.Cancha) error
	EliminarCancha(ctx context.Context, id string) error
}
