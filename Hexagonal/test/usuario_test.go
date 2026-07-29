package test

import (
	"testing"
)

func TestMiTerceraPrueba(t *testing.T) {
	precioPorHora := 50000
	horas := 2
	esperado := 100600

	// 2. Act (Ejecutar la lógica)
	resultado := precioPorHora * horas // Aquí luego llamarás a tu función real de Go

	// 3. Assert (Verificar)
	if resultado != esperado {
		t.Errorf("El precio calculado fue %d, pero se esperaba %d", resultado, esperado)
	}

}
