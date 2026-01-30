<template>
  <div>
    <!-- Navbar estilo Ralph Lauren -->
    <nav class="navbar navbar-expand-lg bg-navy navbar-dark">
      <div class="container">
        <router-link class="navbar-brand fw-bold" to="/">
          <span class="text-white">ESTILO</span> <span class="text-gold">ÚNICO</span>
        </router-link>
        
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav ms-auto">
            <li class="nav-item">
              <router-link class="nav-link text-white" to="/">Marcas</router-link>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <!-- Contenido Principal -->
    <div class="main-content">
      <router-view />
    </div>

    <!-- Footer Simple -->
    <footer class="bg-navy text-white text-center py-3 mt-5">
      <p class="m-0">&copy; 2026 Estilo Único - Sistema de Inventario</p>
    </footer>
  </div>
</template>

<style scoped>
.main-content {
  min-height: 80vh;
}
</style>
