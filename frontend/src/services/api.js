import axios from 'axios';

// Configuración simple de Axios
const api = axios.create({
    baseURL: 'http://127.0.0.1:3000', // IPv4 explícito para evitar error connectex
    headers: {
        'Content-Type': 'application/json'
    }
});

// Métodos fáciles de usar
export default {
    // Marcas
    getMarcas() {
        return api.get('/marcas');
    },

    // Productos
    getProductos() {
        return api.get('/productos');
    },

    getProducto(id) {
        return api.get(`/productos/${id}`);
    },

    crearProducto(producto) {
        return api.post('/productos', producto);
    },

    actualizarProducto(id, datos) {
        return api.patch(`/productos/${id}`, datos);
    }
};
