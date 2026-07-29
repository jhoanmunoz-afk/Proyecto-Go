package services

import (
	"context"
	"errors"
	"fmt"
	"time"

	"Hexagonal/internal/core/domain"
	"Hexagonal/internal/core/ports"
)

type reservaService struct {
	repo ports.ReservaRepository
}

func NuevoReservaService(repo ports.ReservaRepository) ports.ReservaService {
	return &reservaService{repo: repo}
}

func (s *reservaService) CrearReserva(ctx context.Context, res domain.Reserva) (string, error) {
	// 1. Validar que vengan datos básicos
	if res.HoraReserva == "" || res.FechaReserva == "" {
		return "", errors.New("la fecha y hora de la reserva son obligatorias")
	}

	// 2. Comprobar choque de horarios con otra reserva existente
	choque, horaOcupada, err := s.repo.ExisteChoqueHorario(ctx, res.CanchaID, res.NombreCancha, res.FechaReserva, res.HoraReserva)
	if err != nil {
		return "", err
	}
	if choque {
		return "", fmt.Errorf("⚠️ La cancha ya está reservada a las %s. Cada reserva bloquea 1 hora completa", horaOcupada)
	}

	// 3. Preparar estado por defecto y fecha de creación
	res.Estado = "confirmada"
	res.FechaCreacion = time.Now()

	// 4. Guardar en la base de datos
	return s.repo.Crear(ctx, res)
}

func (s *reservaService) ListarPorUsuario(ctx context.Context, cedula string) ([]domain.Reserva, error) {
	return s.repo.ObtenerPorUsuario(ctx, cedula)
}

func (s *reservaService) ListarPorPromotor(ctx context.Context, cedula string) ([]domain.Reserva, error) {
	return s.repo.ObtenerPorPromotor(ctx, cedula)
}

func (s *reservaService) CambiarEstado(ctx context.Context, idReserva string, estado string) error {
	if idReserva == "" || estado == "" {
		return errors.New("el ID y el estado son obligatorios")
	}
	return s.repo.ActualizarEstado(ctx, idReserva, estado)
}
