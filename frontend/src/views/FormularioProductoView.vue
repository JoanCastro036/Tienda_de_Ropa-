<template>
  <div class="container mt-4">
    <div class="card shadow-sm border-0">
      <div class="card-header bg-navy text-white">
        <h4 class="mb-0">{{ isEditing ? 'Editar Producto' : 'Nuevo Producto' }}</h4>
      </div>
      <div class="card-body">
        <form @submit.prevent="guardarProducto">
          
          <!-- Nombre y Descripción -->
          <div class="mb-3">
            <label class="form-label">Nombre del Producto</label>
            <input v-model="producto.nombre" type="text" class="form-control" required placeholder="Ej: Polo Ralph Lauren">
          </div>
          <div class="mb-3">
            <label class="form-label">Descripción</label>
            <textarea v-model="producto.descripcion" class="form-control" rows="2" placeholder="Detalles del producto..."></textarea>
          </div>

          <!-- Talla y Color -->
          <div class="row g-3 mb-3">
            <div class="col-md-6">
              <label class="form-label">Talla</label>
              <select v-model="producto.talla" class="form-select" required>
                <option value="">Seleccionar...</option>
                <option>XS</option><option>S</option><option>M</option><option>L</option><option>XL</option><option>XXL</option>
              </select>
            </div>
            <div class="col-md-6">
              <label class="form-label">Color</label>
              <input v-model="producto.color" type="text" class="form-control" list="colores" placeholder="Ej: Rojo">
              <datalist id="colores">
                <option value="Negro"/><option value="Blanco"/><option value="Azul"/><option value="Rojo"/>
              </datalist>
            </div>
          </div>

          <!-- Precio y Stock -->
          <div class="row g-3 mb-3">
            <div class="col-md-4">
              <label class="form-label">Precio ($)</label>
              <input v-model.number="producto.precio" type="number" step="0.01" class="form-control" required>
            </div>
            <div class="col-md-4">
              <label class="form-label">Stock (Unidades)</label>
              <input v-model.number="producto.stock" type="number" class="form-control" required>
            </div>
            <div class="col-md-4">
              <label class="form-label">Estado</label>
              <select v-model="producto.estado" class="form-select">
                <option value="DISPONIBLE">Disponible</option>
                <option value="AGOTADO">Agotado</option>
                <option value="DESCONTINUADO">Descontinuado</option>
              </select>
            </div>
          </div>

          <!-- Botones -->
          <div class="d-flex justify-content-end gap-2 mt-4">
            <button type="button" class="btn btn-outline-secondary" @click="$router.go(-1)">Cancelar</button>
            <button type="submit" class="btn btn-navy">
              {{ isEditing ? 'Actualizar' : 'Guardar Producto' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import api from '../services/api';

export default {
  data() {
    return {
      producto: {
        nombre: '',
        descripcion: '',
        talla: '',
        color: '',
        precio: 0,
        stock: 0,
        estado: 'DISPONIBLE',
        marcaId: null
      }
    }
  },
  computed: {
    isEditing() {
      return !!this.$route.params.id; // Si hay ID en la URL, es edición
    }
  },
  async mounted() {
    if (this.isEditing) {
      await this.cargarProducto(this.$route.params.id);
    } else if (this.$route.query.marcaId) {
      this.producto.marcaId = parseInt(this.$route.query.marcaId);
    }
  },
  methods: {
    async cargarProducto(id) {
      try {
        const response = await api.getProducto(id);
        this.producto = response.data;
        // La marcaId ya viene en el producto, no necesitamos hacer nada más
      } catch (error) {
        console.error(error);
        alert('Error cargando producto para editar');
      }
    },
    async guardarProducto() {
      try {
        if (this.isEditing) {
          await api.actualizarProducto(this.$route.params.id, this.producto);
          alert('Producto actualizado correctamente');
        } else {
          await api.crearProducto(this.producto);
          alert('Producto creado correctamente');
        }
        this.$router.go(-1); // Volver atrás
      } catch (error) {
        console.error(error);
        alert('Error al guardar: ' + (error.response?.data?.message || error.message));
      }
    }
  }
}
</script>

<style scoped>
.bg-navy { background-color: #002B5C; }
.text-navy { color: #002B5C; }
.btn-navy { background-color: #002B5C; color: white; border: none; }
.btn-navy:hover { background-color: #001f42; }
</style>
