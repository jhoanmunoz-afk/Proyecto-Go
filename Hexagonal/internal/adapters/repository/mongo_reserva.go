package repository

import (
	"Hexagonal/internal/core/domain"
	"Hexagonal/internal/core/ports"
	"context"
	"fmt"

	"go.mongodb.org/mongo-driver/bson"
	"go.mongodb.org/mongo-driver/bson/primitive"
	"go.mongodb.org/mongo-driver/mongo"
)

type mongoReservaRepo struct {
	db *mongo.Database
}

func NuevoMongoReservaRepo(db *mongo.Database) ports.ReservaRepository {
	return &mongoReservaRepo{db: db}
}

func convertirAMinutos(horaStr string) int {
	var h, m int
	_, err := fmt.Sscanf(horaStr, "%d:%d", &h, &m)
	if err != nil {
		return -1
	}
	return h*60 + m
}

func (r *mongoReservaRepo) ExisteChoqueHorario(ctx context.Context, canchaID, nombreCancha, fecha, hora string) (bool, string, error) {
	col := r.db.Collection("reservas")
	minutosNuevos := convertirAMinutos(hora)
	if minutosNuevos == -1 {
		return true, "", fmt.Errorf("formato de hora inválido")
	}

	filtro := bson.M{
		"fechaReserva": fecha,
		"estado":       bson.M{"$ne": "cancelada"},
		"$or": []bson.M{
			{"canchaId": canchaID},
			{"nombreCancha": nombreCancha},
		},
	}

	cursor, err := col.Find(ctx, filtro)
	if err != nil {
		return false, "", err
	}
	defer cursor.Close(ctx)

	for cursor.Next(ctx) {
		var rExistente struct {
			HoraReserva string `bson:"horaReserva"`
		}
		if err := cursor.Decode(&rExistente); err == nil {
			minutosExistentes := convertirAMinutos(rExistente.HoraReserva)
			if minutosExistentes != -1 {
				diferencia := minutosNuevos - minutosExistentes
				if diferencia < 0 {
					diferencia = -diferencia
				}
				if diferencia < 60 {
					return true, rExistente.HoraReserva, nil
				}
			}
		}
	}
	return false, "", nil
}

func (r *mongoReservaRepo) Crear(ctx context.Context, res domain.Reserva) (string, error) {
	col := r.db.Collection("reservas")
	resul, err := col.InsertOne(ctx, res)
	if err != nil {
		return "", err
	}
	objID, ok := resul.InsertedID.(primitive.ObjectID)
	if ok {
		return objID.Hex(), nil
	}
	return "", nil
}

func (r *mongoReservaRepo) ObtenerPorUsuario(ctx context.Context, cedula string) ([]domain.Reserva, error) {
	col := r.db.Collection("reservas")
	cursor, err := col.Find(ctx, bson.M{"usuarioCedula": cedula})
	if err != nil {
		return nil, err
	}
	defer cursor.Close(ctx)

	var reservas []domain.Reserva
	for cursor.Next(ctx) {
		var res domain.Reserva
		if err := cursor.Decode(&res); err == nil {
			reservas = append(reservas, res)
		}
	}
	return reservas, nil
}

func (r *mongoReservaRepo) ObtenerPorPromotor(ctx context.Context, cedulaPromotor string) ([]domain.Reserva, error) {
	colCanchas := r.db.Collection("canchas")
	colReservas := r.db.Collection("reservas")

	cursorCanchas, err := colCanchas.Find(ctx, bson.M{"promotorCedula": cedulaPromotor})
	if err != nil {
		return nil, err
	}
	defer cursorCanchas.Close(ctx)

	var nombresCanchas []string
	for cursorCanchas.Next(ctx) {
		var cancha domain.Cancha
		if err := cursorCanchas.Decode(&cancha); err == nil {
			nombresCanchas = append(nombresCanchas, cancha.Nombre)
		}
	}

	if len(nombresCanchas) == 0 {
		return []domain.Reserva{}, nil
	}

	cursorReservas, err := colReservas.Find(ctx, bson.M{
		"nombreCancha": bson.M{"$in": nombresCanchas},
	})
	if err != nil {
		return nil, err
	}
	defer cursorReservas.Close(ctx)

	var reservas []domain.Reserva
	for cursorReservas.Next(ctx) {
		var res domain.Reserva
		if err := cursorReservas.Decode(&res); err == nil {
			reservas = append(reservas, res)
		}
	}
	return reservas, nil
}

func (r *mongoReservaRepo) ActualizarEstado(ctx context.Context, idReserva string, nuevoEstado string) error {
	col := r.db.Collection("reservas")
	objID, err := primitive.ObjectIDFromHex(idReserva)
	if err != nil {
		return err
	}
	_, err = col.UpdateOne(ctx, bson.M{"_id": objID}, bson.M{"$set": bson.M{"estado": nuevoEstado}})
	return err
}
