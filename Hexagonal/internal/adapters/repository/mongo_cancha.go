package repository

import (
	"context"
	"errors"

	"Hexagonal/internal/core/domain"
	"Hexagonal/internal/core/ports"

	"go.mongodb.org/mongo-driver/bson"
	"go.mongodb.org/mongo-driver/bson/primitive"
	"go.mongodb.org/mongo-driver/mongo"
)

type mongoCanchaRepo struct {
	coleccion *mongo.Collection
}

// NuevoMongoCanchaRepo inicializa el repositorio con la colección de MongoDB
func NuevoMongoCanchaRepo(db *mongo.Database) ports.CanchaRepository {
	return &mongoCanchaRepo{
		coleccion: db.Collection("canchas"),
	}
}

func (r *mongoCanchaRepo) ObtenerTodas(ctx context.Context) ([]domain.Cancha, error) {
	var canchas []domain.Cancha
	cursor, err := r.coleccion.Find(ctx, bson.M{})
	if err != nil {
		return nil, err
	}
	defer cursor.Close(ctx)

	for cursor.Next(ctx) {
		var cancha domain.Cancha
		if err := cursor.Decode(&cancha); err == nil {
			canchas = append(canchas, cancha)
		}
	}

	return canchas, nil
}

func (r *mongoCanchaRepo) Crear(ctx context.Context, cancha domain.Cancha) (string, error) {
	resultado, err := r.coleccion.InsertOne(ctx, cancha)
	if err != nil {
		return "", err
	}

	objID, ok := resultado.InsertedID.(primitive.ObjectID)
	if !ok {
		return "", errors.New("no se pudo obtener el ID generado")
	}

	return objID.Hex(), nil
}

func (r *mongoCanchaRepo) Actualizar(ctx context.Context, id string, cancha domain.Cancha) error {
	objID, err := primitive.ObjectIDFromHex(id)
	if err != nil {
		return errors.New("ID inválido")
	}

	filter := bson.M{"_id": objID}
	update := bson.M{
		"$set": bson.M{
			"nombre":     cancha.Nombre,
			"ciudad":     cancha.Ciudad,
			"ubicacion":  cancha.Ubicacion,
			"tipo":       cancha.Tipo,
			"precioHora": cancha.PrecioHora,
			"imagen":     cancha.Imagen,
		},
	}

	_, err = r.coleccion.UpdateOne(ctx, filter, update)
	return err
}

func (r *mongoCanchaRepo) Eliminar(ctx context.Context, id string) error {
	objID, err := primitive.ObjectIDFromHex(id)
	if err != nil {
		return errors.New("ID inválido")
	}

	res, err := r.coleccion.DeleteOne(ctx, bson.M{"_id": objID})
	if err != nil {
		return err
	}

	if res.DeletedCount == 0 {
		return errors.New("no se encontró la cancha a eliminar")
	}

	return nil
}
