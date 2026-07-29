package handlers

import (
	"Hexagonal/internal/core/domain"
	"Hexagonal/internal/core/ports"
	"net/http"

	"github.com/gin-gonic/gin"
)

type ReservaHandler struct {
	service ports.ReservaService
}

func NuevoReservaHandler(service ports.ReservaService) *ReservaHandler {
	return &ReservaHandler{service: service}
}

func (h *ReservaHandler) CrearReserva(c *gin.Context) {
	var body domain.Reserva
	if err := c.ShouldBindJSON(&body); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Los datos de la reserva están incompletos."})
		return
	}

	id, err := h.service.CrearReserva(c.Request.Context(), body)
	if err != nil {
		c.JSON(http.StatusConflict, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusCreated, gin.H{
		"mensaje": "¡Reserva guardada y separada con éxito!",
		"id":      id,
	})
}

func (h *ReservaHandler) ObtenerPorUsuario(c *gin.Context) {
	cedula := c.Param("cedula")
	reservas, err := h.service.ListarPorUsuario(c.Request.Context(), cedula)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "No pude consultar tus reservas."})
		return
	}
	c.JSON(http.StatusOK, reservas)
}

func (h *ReservaHandler) ObtenerPorPromotor(c *gin.Context) {
	cedula := c.Param("cedula")
	reservas, err := h.service.ListarPorPromotor(c.Request.Context(), cedula)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "No pude traer la lista de reservas recibidas."})
		return
	}
	c.JSON(http.StatusOK, reservas)
}

func (h *ReservaHandler) CambiarEstado(c *gin.Context) {
	id := c.Param("id")
	var body struct {
		NuevoEstado string `json:"nuevoEstado"`
	}
	if err := c.ShouldBindJSON(&body); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Los datos enviados no son válidos."})
		return
	}

	if err := h.service.CambiarEstado(c.Request.Context(), id, body.NuevoEstado); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"mensaje": "El estado de la reserva se actualizó correctamente."})
}
