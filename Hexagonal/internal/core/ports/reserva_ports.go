package ports

import (
	"Hexagonal/internal/core/domain"
	"context"
)

type ReservaRepository interface {
	ExisteChoqueHorario(ctx context.Context, canchaID, nombreCancha, fecha, hora string) (bool, string, error)
	Crear(ctx context.Context, res domain.Reserva) (string, error)
	ObtenerPorUsuario(ctx context.Context, cedula string) ([]domain.Reserva, error)
	ObtenerPorPromotor(ctx context.Context, cedulaPromotor string) ([]domain.Reserva, error)
	ActualizarEstado(ctx context.Context, idReserva string, nuevoEstado string) error
}

type ReservaService interface {
	CrearReserva(ctx context.Context, res domain.Reserva) (string, error)
	ListarPorUsuario(ctx context.Context, cedula string) ([]domain.Reserva, error)
	ListarPorPromotor(ctx context.Context, cedula string) ([]domain.Reserva, error)
	CambiarEstado(ctx context.Context, idReserva string, estado string) error
}
