import { createRouter, createWebHistory } from 'vue-router'
import MarcasView from '../views/MarcasView.vue'
import ProductosView from '../views/ProductosView.vue'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'marcas',
            component: MarcasView
        },
        {
            path: '/productos/:marcaId',
            name: 'productos',
            component: ProductosView
        },
        {
            path: '/productos/nuevo',
            name: 'nuevo-producto',
            component: () => import('../views/FormularioProductoView.vue')
        },
        {
            path: '/productos/editar/:id',
            name: 'editar-producto',
            component: () => import('../views/FormularioProductoView.vue')
        }
    ]
})

export default router
