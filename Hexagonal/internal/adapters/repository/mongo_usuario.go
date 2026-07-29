package repository

import (
	"Hexagonal/internal/core/domain"
	"Hexagonal/internal/core/ports"
	"context"

	"go.mongodb.org/mongo-driver/bson"
	"go.mongodb.org/mongo-driver/mongo"
)

type mongoUsuarioRepo struct {
	coleccion *mongo.Collection
}

func NuevoMongoUsuarioRepo(db *mongo.Database) ports.UsuarioRepository {
	return &mongoUsuarioRepo{coleccion: db.Collection("usuarios")}
}

// AHORA BUSCA POR EMAIL O NOMBRE
func (r *mongoUsuarioRepo) ObtenerPorUsuario(ctx context.Context, identificador string) (*domain.Usuario, error) {
	var usr domain.Usuario
	filtro := bson.M{
		"$or": []bson.M{
			{"email": identificador},
			{"nombre": identificador},
		},
	}
	err := r.coleccion.FindOne(ctx, filtro).Decode(&usr)
	if err != nil {
		return nil, err
	}
	return &usr, nil
}

// AHORA BUSCA POR 'numeroDocumento'
func (r *mongoUsuarioRepo) ObtenerPorCedula(ctx context.Context, cedula string) (*domain.Usuario, error) {
	var usr domain.Usuario
	err := r.coleccion.FindOne(ctx, bson.M{"numeroDocumento": cedula}).Decode(&usr)
	if err != nil {
		return nil, err
	}
	return &usr, nil
}

// VERIFICA DUPLICADOS CON LOS NUEVOS CAMPOS
func (r *mongoUsuarioRepo) ExisteUsuarioOCedula(ctx context.Context, email, cedula string) (bool, error) {
	filtro := bson.M{
		"$or": []bson.M{
			{"email": email},
			{"numeroDocumento": cedula},
		},
	}
	count, err := r.coleccion.CountDocuments(ctx, filtro)
	return count > 0, err
}

func (r *mongoUsuarioRepo) Crear(ctx context.Context, usr domain.Usuario) error {
	_, err := r.coleccion.InsertOne(ctx, usr)
	return err
}
