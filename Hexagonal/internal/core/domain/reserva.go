package domain

import (
	"time"

	"go.mongodb.org/mongo-driver/bson/primitive"
)

type Reserva struct {
	ID              primitive.ObjectID `bson:"_id,omitempty" json:"id"`
	CanchaID        string             `bson:"canchaId" json:"canchaId"`
	NombreCancha    string             `bson:"nombreCancha" json:"nombreCancha"`
	UsuarioCedula   string             `bson:"usuarioCedula" json:"usuarioCedula"`
	NombreUsuario   string             `bson:"nombreUsuario" json:"nombreUsuario"`
	TelefonoUsuario string             `bson:"telefonoUsuario" json:"telefonoUsuario"`
	FechaReserva    string             `bson:"fechaReserva" json:"fechaReserva"`
	HoraReserva     string             `bson:"horaReserva" json:"horaReserva"`
	MetodoPago      string             `bson:"metodoPago" json:"metodoPago"`
	MontoTotal      int                `bson:"montoTotal" json:"montoTotal"`
	Estado          string             `bson:"estado" json:"estado"`
	FechaCreacion   time.Time          `bson:"fechaCreacion" json:"fechaCreacion"`
}
