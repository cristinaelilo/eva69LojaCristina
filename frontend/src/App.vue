<script setup>
import { ref, onMounted } from 'vue'

const API = 'http://localhost:3000/reservas'

const reservas = ref([])
const mensaje = ref('')
const form = ref({ codigo: '', huesped: '', alojamiento: '', noches: 1, tarifa_noche: 0 })

async function cargarReservas() {
  const respuesta = await fetch(API)
  reservas.value = await respuesta.json()
}

async function registrar() {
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

    mensaje.value = 'Reserva registrada: ' + datos.codigo_confirmacion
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
    <input v-model="form.codigo" placeholder="Código (RES-123)" />
    <input v-model="form.huesped" placeholder="Huésped" />
    <input v-model="form.alojamiento" placeholder="Alojamiento" />
    <input type="number" v-model.number="form.noches" placeholder="Noches" />
    <input type="number" step="0.01" v-model.number="form.tarifa_noche" placeholder="Tarifa por noche" />
    <button>Registrar</button>
  </form>

  <p>{{ mensaje }}</p>

  <h2>Reservas</h2>

  <div v-for="r in reservas" :key="r.codigo" class="tarjeta" :class="{ alerta: r.total > 500 }">
    <p><b>{{ r.codigo }}</b> - {{ r.huesped }} - {{ r.alojamiento }}</p>
    <p>{{ r.noches }} noches x USD {{ r.tarifa_noche.toFixed(2) }}</p>
    <p>Total: USD {{ r.total.toFixed(2) }} | Confirmación: {{ r.codigo_confirmacion }}</p>
    <p v-if="r.total > 500" class="advertencia">⚠️ Total mayor a USD 500</p>
  </div>
</template>

<style>
body {
  font-family: Arial, sans-serif;
  max-width: 500px;
  margin: 30px auto;
}

form {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

input, button {
  padding: 8px;
}

.tarjeta {
  border: 1px solid #ccc;
  border-radius: 6px;
  padding: 10px;
  margin-bottom: 10px;
}

.alerta {
  border: 3px solid orange;
}

.advertencia {
  color: orange;
  font-weight: bold;
}
</style>