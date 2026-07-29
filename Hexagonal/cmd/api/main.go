package main

import (
	"log"
	"os"

	"Hexagonal/database"
	"Hexagonal/internal/adapters/handlers"
	"Hexagonal/internal/adapters/repository"
	"Hexagonal/internal/core/services"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
)

func main() {
	_ = godotenv.Load()
	database.ConectarBD()

	db := database.ObtenerColeccion("canchas").Database()

	// --- 1. Módulo Canchas ---
	canchaRepo := repository.NuevoMongoCanchaRepo(db)
	canchaService := services.NuevoCanchaService(canchaRepo)
	canchaHandler := handlers.NuevoCanchaHandler(canchaService)

	// --- 2. Módulo Usuarios ---
	usuarioRepo := repository.NuevoMongoUsuarioRepo(db)
	usuarioService := services.NuevoUsuarioService(usuarioRepo)
	usuarioHandler := handlers.NuevoUsuarioHandler(usuarioService)

	// --- 3. Módulo Reservas ---
	reservaRepo := repository.NuevoMongoReservaRepo(db)
	reservaService := services.NuevoReservaService(reservaRepo)
	reservaHandler := handlers.NuevoReservaHandler(reservaService)

	router := gin.Default()

	router.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"http://localhost:5173", "http://localhost:3000"},
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Authorization"},
		AllowCredentials: true,
	}))

	api := router.Group("/api")
	{
		// Canchas
		api.GET("/canchas", canchaHandler.ObtenerCanchas)
		api.POST("/canchas", canchaHandler.PublicarCancha)
		api.PUT("/canchas/:id", canchaHandler.ActualizarCancha)
		api.DELETE("/canchas/:id", canchaHandler.EliminarCancha)

		// Usuarios
		api.POST("/usuarios/login", usuarioHandler.Login)
		api.POST("/usuarios/registro", usuarioHandler.Registro)
		api.POST("/usuarios/confirmar-clave", usuarioHandler.ConfirmarClave)
		api.POST("/promotores/registro", usuarioHandler.RegistrarPromotor)

		// Reservas
		api.POST("/reservas", reservaHandler.CrearReserva)
		api.GET("/reservas/usuario/:cedula", reservaHandler.ObtenerPorUsuario)
		api.GET("/reservas/promotor/:cedula", reservaHandler.ObtenerPorPromotor)
		api.PUT("/reservas/:id/estado", reservaHandler.CambiarEstado)
	}

	puerto := os.Getenv("PORT")
	if puerto == "" {
		puerto = "5000"
	}

	log.Printf("Servidor corriendo con Arquitectura Hexagonal en http://localhost:%s\n", puerto)
	router.Run(":" + puerto)
}
