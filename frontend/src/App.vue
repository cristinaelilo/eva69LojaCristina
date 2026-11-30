<script setup>
import { ref, onMounted } from 'vue'

const API = 'http://localhost:3000/reservas'

const reservas = ref([])
const mensaje = ref('')
const form = ref({
  codigo: '',
  huesped: '',
  alojamiento: '',
  noches: 1,
  tarifa_noche: 0
})

async function cargarReservas() {
  try {
    const respuesta = await fetch(API)
    reservas.value = await respuesta.json()
  } catch (error) {
    mensaje.value = 'No se pudo conectar con el servidor'
  }
}

async function registrar() {
  mensaje.value = ''
  try {
    const respuesta = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form.value)
    })
    const datos = await respuesta.json()

    if (!respuesta.ok) {
      mensaje.value = 'Error: ' + datos.error
      return
    }

    mensaje.value = 'Reserva registrada. Confirmación: ' + datos.codigo_confirmacion
    form.value = { codigo: '', huesped: '', alojamiento: '', noches: 1, tarifa_noche: 0 }
    cargarReservas()
  } catch (error) {
    mensaje.value = 'No se pudo conectar con el servidor'
  }
}

onMounted(cargarReservas)
</script>

<template>
  <h1>Reservas de alojamiento</h1>

  <form @submit.prevent="registrar">
    <label>Código</label>
    <input v-model="form.codigo" placeholder="RES-123" />

    <label>Huésped</label>
    <input v-model="form.huesped" />

    <label>Alojamiento</label>
    <input v-model="form.alojamiento" />

    <label>Noches</label>
    <input type="number" v-model.number="form.noches" />

    <label>Tarifa por noche</label>
    <input type="number" step="0.01" v-model.number="form.tarifa_noche" />

    <button type="submit">Registrar</button>
  </form>

  <p>{{ mensaje }}</p>

  <h2>Reservas registradas</h2>

  <div
    v-for="reserva in reservas"
    :key="reserva.codigo"
    class="tarjeta"
    :class="{ alerta: reserva.total > 500 }"
  >
    <p><b>Código:</b> {{ reserva.codigo }}</p>
    <p><b>Huésped:</b> {{ reserva.huesped }}</p>
    <p><b>Alojamiento:</b> {{ reserva.alojamiento }}</p>
    <p><b>Noches:</b> {{ reserva.noches }}</p>
    <p><b>Tarifa por noche:</b> USD {{ reserva.tarifa_noche.toFixed(2) }}</p>
    <p><b>Total:</b> USD {{ reserva.total.toFixed(2) }}</p>
    <p><b>Confirmación:</b> {{ reserva.codigo_confirmacion }}</p>
    <p v-if="reserva.total > 500" class="advertencia">⚠️ Total mayor a USD 500</p>
  </div>
</template>

<style>
body {
  font-family: Arial, sans-serif;
  margin: 20px;
}

form {
  display: flex;
  flex-direction: column;
  max-width: 300px;
  gap: 5px;
}

button {
  margin-top: 10px;
  padding: 8px;
}

.tarjeta {
  border: 1px solid #ccc;
  padding: 10px;
  margin-bottom: 10px;
  max-width: 400px;
}

.alerta {
  border: 3px solid orange;
}

.advertencia {
  color: orange;
  font-weight: bold;
}
</style>