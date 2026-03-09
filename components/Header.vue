<template>
  <v-app-bar color="primary" dark>
    <v-app-bar-nav-icon></v-app-bar-nav-icon>
    
    <!-- Lado izquierdo - Icono y nombre de empresa -->
    <v-toolbar-title class="d-flex align-center">
      <div class="d-flex flex-column align-center">
        <v-icon size="50" color="white">mdi-domain</v-icon>
        <span class="mt-1">Empresa Tech</span>
      </div>
    </v-toolbar-title>

    <v-spacer></v-spacer>

    <!-- Menú de navegación - solo mostrar si está autenticado -->
    <template v-if="isAuthenticated">
      <v-btn to="/about" variant="text" color="white">
        Sobre Nosotros
      </v-btn>
      
      <v-btn to="/products" variant="text" color="white">
        Productos
      </v-btn>
      
      <v-btn to="/dashboard" variant="text" color="white">
        Panel
      </v-btn>
      
      <v-btn @click="handleLogout" variant="text" color="white">
        Cerrar Sesión
      </v-btn>
    </template>
    
    <!-- Si no está autenticado, mostrar login y registro más navegación -->
    <template v-else>
      <v-btn to="/about" variant="text" color="white">
        Sobre Nosotros
      </v-btn>
      
      <v-btn to="/products" variant="text" color="white">
        Productos
      </v-btn>
      
      <v-btn to="/login" variant="text" color="white">
        Iniciar Sesión
      </v-btn>
      
      <v-btn to="/register" variant="text" color="white">
        Crear Cuenta
      </v-btn>
    </template>
  </v-app-bar>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const isAuthenticated = ref(false)

// Función para verificar el estado de autenticación
const checkAuthStatus = () => {
  isAuthenticated.value = localStorage.getItem('isAuthenticated') === 'true'
}

onMounted(() => {
  checkAuthStatus()
  
  // Escuchar cambios en localStorage
  window.addEventListener('storage', checkAuthStatus)
  
  // También verificar periódicamente para detectar cambios en la misma página
  const interval = setInterval(checkAuthStatus, 1000)
  
  // Limpiar al desmontar
  onUnmounted(() => {
    window.removeEventListener('storage', checkAuthStatus)
    clearInterval(interval)
  })
})

const handleLogout = () => {
  localStorage.removeItem('isAuthenticated')
  localStorage.removeItem('userEmail')
  isAuthenticated.value = false
  router.push('/login')
}
</script>

<style scoped>
.v-toolbar-title {
  font-size: 1.2rem;
}
</style>
