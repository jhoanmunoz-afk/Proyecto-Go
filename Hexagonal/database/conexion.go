package database

import (
	"context"
	"fmt"
	"log"
	"os"
	"time"

	"github.com/joho/godotenv"
	"go.mongodb.org/mongo-driver/mongo"
	"go.mongodb.org/mongo-driver/mongo/options"
)

var DB *mongo.Client

// ConectarBD inicializa la conexión con MongoDB Atlas
func ConectarBD() {
	_ = godotenv.Load() // Carga el archivo .env de la raíz

	mongoURI := os.Getenv("MONGO_URI")
	if mongoURI == "" {
		log.Fatal("ERROR: La variable MONGO_URI está vacía. Verifica el archivo .env")
	}

	fmt.Println("Conectando a MongoDB Atlas...")

	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()

	client, err := mongo.Connect(ctx, options.Client().ApplyURI(mongoURI))
	if err != nil {
		log.Fatal("Error en la configuración del cliente Mongo: ", err)
	}

	// Comprobamos la conectividad
	err = client.Ping(ctx, nil)
	if err != nil {
		log.Fatal("Error de red con MongoDB Atlas: ", err, "\n Revisa que en MongoDB Atlas (Network Access) la IP 0.0.0.0/0 esté permitida.")
	}

	fmt.Println("Conexión exitosa a MongoDB Atlas (MarkSportsDB)")
	DB = client
}

// ObtenerColeccion devuelve la colección seleccionada de la base de datos 'MarkSportsDB'
func ObtenerColeccion(nombreColeccion string) *mongo.Collection {
	return DB.Database("MarkSportsDB").Collection(nombreColeccion)
}
