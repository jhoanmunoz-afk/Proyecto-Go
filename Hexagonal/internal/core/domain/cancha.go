package domain

import "go.mongodb.org/mongo-driver/bson/primitive"

type Cancha struct {
	ID             primitive.ObjectID `bson:"_id,omitempty" json:"id"`
	Nombre         string             `bson:"nombre" json:"nombre"`
	Tipo           string             `bson:"tipo" json:"tipo"`
	Ciudad         string             `bson:"ciudad" json:"ciudad"`
	Ubicacion      string             `bson:"ubicacion" json:"ubicacion"`
	PrecioHora     int                `bson:"precioHora" json:"precioHora"`
	Imagen         string             `bson:"imagen" json:"imagen"`
	PromotorCedula string             `bson:"promotorCedula" json:"promotorCedula"`
	Disponible     bool               `bson:"disponible" json:"disponible"`
	HoraApertura   string             `bson:"horaApertura" json:"horaApertura"` // 👈 Ej: "08:00"
	HoraCierre     string             `bson:"horaCierre" json:"horaCierre"`     // 👈 Ej: "22:00"
}
