<template>
  <div class="container mt-4">
    <button class="btn btn-outline-secondary mb-4" @click="$router.push('/')">
      &larr; Volver a Marcas
    </button>
    
    <div class="d-flex justify-content-between align-items-center mb-4 border-bottom pb-2">
      <h2 class="text-navy fw-bold">Productos de la Marca</h2>
      <button class="btn btn-rl" @click="irACrear">
        + Agregar Producto
      </button>
    </div>

    <!-- Formulario eliminado (ahora es una vista separada) -->
    <div v-if="mostrarFormulario" class="card card-rl p-4 mb-5 bg-light">
      <h5 class="mb-3 text-gold fw-bold">Nuevo Producto</h5>
      <form @submit.prevent="guardarProducto">
        <div class="row">
          <div class="col-md-6 mb-3">
            <label class="form-label">Nombre</label>
            <input v-model="nuevo.nombre" type="text" class="form-control" required>
          </div>
          <div class="col-md-6 mb-3">
             <label class="form-label">Descripción</label>
             <input v-model="nuevo.descripcion" type="text" class="form-control" required>
          </div>
          <div class="col-md-3 mb-3">
             <label class="form-label">Talla</label>
             <select v-model="nuevo.talla" class="form-select" required>
               <option>S</option><option>M</option><option>L</option><option>XL</option>
             </select>
          </div>
          <div class="col-md-3 mb-3">
             <label class="form-label">Color</label>
             <input v-model="nuevo.color" type="text" class="form-control" required>
          </div>
          <div class="col-md-3 mb-3">
             <label class="form-label">Precio ($)</label>
             <input v-model.number="nuevo.precio" type="number" step="0.01" class="form-control" required>
          </div>
          <div class="col-md-3 mb-3">
             <label class="form-label">Stock</label>
             <input v-model.number="nuevo.stock" type="number" class="form-control" required>
          </div>
        </div>
        <button type="submit" class="btn btn-rl w-100 mt-2">Guardar Producto</button>
      </form>
    </div>

    <!-- Lista de Productos -->
    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-navy"></div>
    </div>
    
    <div v-else-if="productosFiltrados.length === 0" class="alert alert-info text-center">
      No hay productos registrados para esta marca aún. ¡Agrega el primero!
    </div>
    
    <div v-else class="row g-4">
      <div v-for="prod in productosFiltrados" :key="prod.id" class="col-md-4">
        <div class="card border-0 shadow-sm h-100">
          <div class="card-body">
            <h5 class="card-title text-navy fw-bold">{{ prod.nombre }}</h5>
            <p class="text-muted small mb-1">{{ prod.descripcion }}</p>
            <div class="d-flex justify-content-between mt-3">
              <span class="badge bg-navy">{{ prod.talla }}</span>
              <span class="badge bg-light text-dark border">{{ prod.color }}</span>
            </div>
            <h4 class="mt-3 text-gold fw-bold">${{ prod.precio }}</h4>
            
             <div class="mt-3 pt-3 border-top">
               <div class="d-flex justify-content-between align-items-center">
                 <small class="text-muted">Stock: {{ prod.stock }}</small>
                 <div>
                   <button class="btn btn-sm btn-outline-primary me-2" @click.stop="irAEditar(prod)">Editar</button>
                   <span :class="{'badge': true, 'bg-success': prod.stock > 0, 'bg-danger': prod.stock === 0}">
                     {{ prod.stock > 0 ? 'Disponible' : 'Agotado' }}
                   </span>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import api from '../services/api';

export default {
  data() {
    return {
      productos: [],
      loading: true,
      mostrarFormulario: false,
      nuevo: {
        nombre: '',
        descripcion: '',
        talla: 'M',
        color: '',
        precio: 0,
        stock: 10
      }
    }
  },
  computed: {
    marcaId() {
      return parseInt(this.$route.params.marcaId); // ID de la URL
    },
    productosFiltrados() {
      // Filtramos los productos que pertenecen a la marca actual
      return this.productos.filter(p => p.marca && p.marca.id === this.marcaId);
    }
  },
  async mounted() {
    await this.cargarProductos();
  },
  methods: {
    irACrear() {
      this.$router.push({ 
        name: 'nuevo-producto', 
        query: { marcaId: this.marcaId } 
      });
    },
    irAEditar(producto) {
      this.$router.push({ 
        name: 'editar-producto', 
        params: { id: producto.id } 
      });
    },
    async cargarProductos() {
      try {
        const res = await api.getProductos();
        this.productos = res.data;
        this.loading = false;
      } catch (e) {
        // Ignoramos error si es por recarga rápida
      }
    }
  }
}
</script>
