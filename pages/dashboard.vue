<template>
  <v-container fluid class="pa-6">
    <div class="d-flex justify-space-between align-center mb-8">
      <h1 class="text-h3">Panel de Usuario</h1>
      <v-btn 
        color="error" 
        variant="elevated"
        prepend-icon="mdi-logout"
        @click="handleLogout"
      >
        Cerrar Sesión
      </v-btn>
    </div>
    
    <v-row justify="center" class="ga-6">
      <!-- Tarjeta 1: Datos personales -->
      <v-col cols="12" sm="6" md="6" lg="6" xl="6" class="d-flex justify-center">
        <PersonalDataCard 
          :user-data="userData" 
          :show-data="showPersonalData"
          @toggle-data="showPersonalData = !showPersonalData"
        />
      </v-col>
      
      <!-- Tarjeta 2: Años en la empresa -->
      <v-col cols="12" sm="6" md="6" lg="6" xl="6" class="d-flex justify-center">
        <WorkInfoCard 
          :user-data="userData"
          @view-history="handleViewHistory"
        />
      </v-col>
      
      <!-- Tarjeta 3: Beneficios -->
      <v-col cols="12" sm="6" md="6" lg="6" xl="6" class="d-flex justify-center">
        <BenefitsCard 
          :user-data="userData"
          @view-details="handleViewBenefits"
        />
      </v-col>
      
      <!-- Tarjeta 4: Registro de salida -->
      <v-col cols="12" sm="6" md="6" lg="6" xl="6" class="d-flex justify-center">
        <TimeRecordCard 
          :user-data="userData"
          @register-exit="handleRegisterExit"
        />
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import PersonalDataCard from '~/components/PersonalDataCard.vue'
import WorkInfoCard from '~/components/WorkInfoCard.vue'
import BenefitsCard from '~/components/BenefitsCard.vue'
import TimeRecordCard from '~/components/TimeRecordCard.vue'

const router = useRouter()
const showPersonalData = ref(false)
const userData = ref({})

// Cargar datos del usuario al montar el componente
onMounted(() => {
  const savedUserData = localStorage.getItem('userData')
  if (savedUserData) {
    userData.value = JSON.parse(savedUserData)
  }
})

const handleLogout = () => {
  localStorage.removeItem('isAuthenticated')
  localStorage.removeItem('userEmail')
  localStorage.removeItem('userData')
  router.push('/login')
}

// Manejadores de eventos para los componentes
const handleViewHistory = () => {
  alert('Ver historial laboral - Función en desarrollo')
}

const handleViewBenefits = () => {
  alert('Ver detalles de beneficios - Función en desarrollo')
}

const handleRegisterExit = () => {
  alert('Registro de salida - Función en desarrollo')
}
</script>

<style scoped>
.v-card {
  transition: transform 0.3s ease;
}

.v-card:hover {
  transform: translateY(-2px);
}
</style>
