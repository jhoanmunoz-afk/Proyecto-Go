package domain

import "go.mongodb.org/mongo-driver/bson/primitive"

type Usuario struct {
	ID              primitive.ObjectID `bson:"_id,omitempty" json:"id,omitempty"`
	Nombre          string             `bson:"nombre" json:"nombre"`
	TipoDocumento   string             `bson:"tipoDocumento" json:"tipoDocumento"`
	NumeroDocumento string             `bson:"numeroDocumento" json:"numeroDocumento"`
	Telefono        string             `bson:"telefono" json:"telefono"`
	Rol             string             `bson:"rol" json:"rol"`
	Email           string             `bson:"email" json:"email"`
	Password        string             `bson:"password" json:"password"`
	Estado          string             `bson:"estado" json:"estado"`
}
