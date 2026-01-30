<template>
  <div class="container mt-5">
    <h2 class="text-center mb-5 text-navy fw-bold">NUESTRAS <span class="text-gold">MARCAS</span></h2>
    
    <div v-if="loading" class="text-center text-secondary">
      <div class="spinner-border" role="status"></div>
      <p>Cargando catálogo...</p>
    </div>

    <div v-else class="row g-4">
      <div v-for="marca in marcas" :key="marca.id" class="col-md-4 col-sm-6">
        <div class="card card-rl h-100 shadow-sm" @click="verProductos(marca.id)" style="cursor: pointer;">
          <div class="card-body text-center d-flex flex-column align-items-center justify-content-center">
            <!-- Si no hay imagen, muestra un placeholder -->
            <!-- Logo removed for simplicity -->
            <h5 class="card-title text-navy fw-bold">{{ marca.nombre }}</h5>
            <p class="card-text text-muted small">{{ marca.pais }}</p>
          </div>
          <div class="card-footer bg-white border-0 text-center pb-3">
             <button class="btn btn-sm btn-rl px-4">Ver Productos</button>
          </div>
        </div>
      </div>
      
      <!-- Mensaje si no hay datos -->
      <div v-if="marcas.length === 0" class="col-12 text-center text-muted">
        <p>No se encontraron marcas registradas.</p>
        <p class="small">Asegúrate de haber creado alguna marca en el backend (Postman/Insomnia) o pídeme que cree un script de semillas.</p>
      </div>
    </div>
  </div>
</template>

<script>
import api from '../services/api';

export default {
  data() {
    return {
      marcas: [],
      loading: true
    }
  },
  async mounted() {
    try {
      // Llamada simple al backend
      const response = await api.getMarcas();
      this.marcas = response.data;
    } catch (error) {
      console.error('Error cargando marcas:', error);
      console.error('Error cargando marcas:', error);
      alert('Error de conexión con el backend: ' + (error.message || error));
    } finally {
      this.loading = false;
    }
  },
  methods: {
    verProductos(id) {
      this.$router.push('/productos/' + id);
    }
  }
}
</script>

<style scoped>
.card-rl:hover {
  transform: translateY(-5px);
  transition: transform 0.3s ease;
  box-shadow: 0 10px 20px rgba(0,0,0,0.1) !important;
}
</style>
