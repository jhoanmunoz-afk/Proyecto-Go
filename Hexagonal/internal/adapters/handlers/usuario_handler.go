package handlers

import (
	"context"
	"net/http"
	"time"

	"Hexagonal/database"
	"Hexagonal/internal/core/domain"
	"Hexagonal/internal/core/ports"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/bson"
)

type UsuarioHandler struct {
	service ports.UsuarioService
}

func NuevoUsuarioHandler(service ports.UsuarioService) *UsuarioHandler {
	return &UsuarioHandler{service: service}
}

func (h *UsuarioHandler) Login(c *gin.Context) {
	var body struct {
		Usuario    string `json:"usuario"` // Acepta email o nombre enviado por React
		Contrasena string `json:"contrasena"`
	}
	if err := c.ShouldBindJSON(&body); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Por favor escribe tu usuario y contraseña."})
		return
	}

	usr, err := h.service.Login(c.Request.Context(), body.Usuario, body.Contrasena)
	if err != nil {
		c.JSON(http.StatusUnauthorized, gin.H{"error": err.Error()})
		return
	}

	// Respondemos mapeando a los nombres nuevos para el frontend
	c.JSON(http.StatusOK, gin.H{
		"mensaje": "¡Bienvenido a MarkSports!",
		"usuario": gin.H{
			"nombre":          usr.Nombre,
			"cedula":          usr.NumeroDocumento,
			"numeroDocumento": usr.NumeroDocumento,
			"telefono":        usr.Telefono,
			"rol":             usr.Rol,
			"email":           usr.Email,
		},
	})
}

func (h *UsuarioHandler) Registro(c *gin.Context) {
	var body domain.Usuario
	if err := c.ShouldBindJSON(&body); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"mensaje": "Los datos del formulario no son válidos."})
		return
	}

	if err := h.service.Registro(c.Request.Context(), body); err != nil {
		c.JSON(http.StatusConflict, gin.H{"mensaje": err.Error()})
		return
	}

	c.JSON(http.StatusCreated, gin.H{"mensaje": "¡Te has registrado con éxito!"})
}

// 🏢 AQUÍ SE GUARDA LA CANCHA EN MONGO ATLAS
func (h *UsuarioHandler) RegistrarPromotor(c *gin.Context) {
	coleccionPromotores := database.ObtenerColeccion("promotores")
	coleccionCanchas := database.ObtenerColeccion("canchas")
	coleccionUsuarios := database.ObtenerColeccion("usuarios")

	ctx, cancel := context.WithTimeout(c.Request.Context(), 10*time.Second)
	defer cancel()

	var datosBody struct {
		UsuarioId         string `json:"usuarioId"`
		NombreComplejo    string `json:"nombreComplejo"`
		NitORut           string `json:"nitORut"`
		CiudadComplejo    string `json:"ciudadComplejo"`
		DireccionComplejo string `json:"direccionComplejo"`
		TelefonoContacto  string `json:"telefonoContacto"`
		TipoCancha        string `json:"tipoCancha"`
		PrecioHora        int    `json:"precioHora"`
		Imagen            string `json:"imagen"`
		HoraApertura      string `json:"horaApertura"`
		HoraCierre        string `json:"horaCierre"`
	}

	// 1. Primero leemos el JSON del cliente
	if err := c.ShouldBindJSON(&datosBody); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Los datos del complejo no están en el formato correcto."})
		return
	}

	// 2. Después evaluamos los valores por defecto si vienen vacíos
	horaApertura := datosBody.HoraApertura
	if horaApertura == "" {
		horaApertura = "08:00"
	}
	horaCierre := datosBody.HoraCierre
	if horaCierre == "" {
		horaCierre = "22:00"
	}

	// Guardar en la colección 'promotores'
	nuevoPromotor := bson.M{
		"usuarioId":         datosBody.UsuarioId,
		"nombreComplejo":    datosBody.NombreComplejo,
		"nitORut":           datosBody.NitORut,
		"telefonoContacto":  datosBody.TelefonoContacto,
		"ciudadComplejo":    datosBody.CiudadComplejo,
		"direccionComplejo": datosBody.DireccionComplejo,
		"fechaRegistro":     time.Now(),
	}

	_, err := coleccionPromotores.InsertOne(ctx, nuevoPromotor)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "No pude registrar los datos del promotor."})
		return
	}

	// Asignar valores por defecto para la cancha
	imagenCancha := datosBody.Imagen
	if imagenCancha == "" {
		imagenCancha = "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?q=80&w=500&auto=format&fit=crop"
	}
	tipoCancha := datosBody.TipoCancha
	if tipoCancha == "" {
		tipoCancha = "Fútbol 5"
	}
	ciudadCancha := datosBody.CiudadComplejo
	if ciudadCancha == "" {
		ciudadCancha = "Bogotá"
	}

	// Guardar en la colección 'canchas'
	nuevaCancha := domain.Cancha{
		Nombre:         datosBody.NombreComplejo,
		Tipo:           tipoCancha,
		Ciudad:         ciudadCancha,
		Ubicacion:      datosBody.DireccionComplejo,
		PrecioHora:     datosBody.PrecioHora,
		Imagen:         imagenCancha,
		PromotorCedula: datosBody.UsuarioId,
		Disponible:     true,
		HoraApertura:   horaApertura,
		HoraCierre:     horaCierre,
	}

	resCancha, err := coleccionCanchas.InsertOne(ctx, nuevaCancha)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "No pude publicar la cancha en el catálogo."})
		return
	}

	// Actualizar el rol del usuario a 'promotor'
	_, _ = coleccionUsuarios.UpdateOne(
		ctx,
		bson.M{"numeroCedula": datosBody.UsuarioId},
		bson.M{"$set": bson.M{"rol": "promotor"}},
	)

	c.JSON(http.StatusCreated, gin.H{
		"mensaje": "¡Tu cancha ha sido publicada con éxito y ya aparece en el catálogo!",
		"id":      resCancha.InsertedID,
	})
}

// 🔐 METODO HTTP DEL HANDLER: Confirma la clave desde la petición HTTP del Frontend
func (h *UsuarioHandler) ConfirmarClave(c *gin.Context) {
	var body struct {
		Cedula     string `json:"cedula"`
		Contrasena string `json:"contrasena"`
	}

	if err := c.ShouldBindJSON(&body); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Debes ingresar tu cédula y contraseña."})
		return
	}

	valido, err := h.service.ConfirmarClave(c.Request.Context(), body.Cedula, body.Contrasena)
	if err != nil || !valido {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Contraseña incorrecta. Inténtalo de nuevo."})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"valido":  true,
		"mensaje": "Acceso concedido al panel privado.",
	})
}
