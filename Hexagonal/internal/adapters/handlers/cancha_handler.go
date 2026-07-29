package handlers

import (
	"net/http"

	"Hexagonal/internal/core/domain"
	"Hexagonal/internal/core/ports"

	"github.com/gin-gonic/gin"
)

type CanchaHandler struct {
	service ports.CanchaService
}

// NuevoCanchaHandler inyecta el servicio de canchas en el handler HTTP
func NuevoCanchaHandler(service ports.CanchaService) *CanchaHandler {
	return &CanchaHandler{service: service}
}

// ObtenerCanchas procesa GET /api/canchas
func (h *CanchaHandler) ObtenerCanchas(c *gin.Context) {
	canchas, err := h.service.ListarCanchas(c.Request.Context())
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Tuve un problema al buscar las canchas en la base de datos."})
		return
	}
	c.JSON(http.StatusOK, canchas)
}

// PublicarCancha procesa POST /api/canchas
func (h *CanchaHandler) PublicarCancha(c *gin.Context) {
	var cancha domain.Cancha
	if err := c.ShouldBindJSON(&cancha); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Los datos del complejo no están en el formato correcto."})
		return
	}

	id, err := h.service.PublicarCancha(c.Request.Context(), cancha)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusCreated, gin.H{
		"mensaje": "¡Tu cancha ha sido publicada con éxito y ya aparece en el catálogo!",
		"id":      id,
	})
}

// ActualizarCancha procesa PUT /api/canchas/:id
func (h *CanchaHandler) ActualizarCancha(c *gin.Context) {
	id := c.Param("id")
	var cancha domain.Cancha
	if err := c.ShouldBindJSON(&cancha); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Los datos enviados para actualizar la cancha no son válidos."})
		return
	}

	if err := h.service.EditarCancha(c.Request.Context(), id, cancha); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"mensaje": "¡Cancha actualizada con éxito!"})
}

// EliminarCancha procesa DELETE /api/canchas/:id
func (h *CanchaHandler) EliminarCancha(c *gin.Context) {
	id := c.Param("id")
	if err := h.service.EliminarCancha(c.Request.Context(), id); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"mensaje": "Cancha eliminada exitosamente."})
}
