<template>
  <v-container fluid class="fill-height">
    <v-row justify="center" align="center" class="pa-4">
      <!-- Tarjeta de login -->
      <v-col cols="12" sm="8" md="6" lg="4">
        <v-card elevation="12" class="overflow-hidden">
          <!-- Header con gradiente -->
          <div class="bg-gradient-to-r from-primary to-secondary pa-8 text-center">
            <v-icon size="80" color="white" class="mb-4">mdi-account-circle</v-icon>
            <h1 class="text-h4 font-weight-bold text-white mb-2">
              Bienvenido
            </h1>
            <p class="text-white opacity-90">
              Ingresa tus credenciales para continuar
            </p>
          </div>
          
          <v-card-text class="pa-8">
            <v-form @submit.prevent="handleLogin" ref="loginForm">
              <v-text-field
                v-model="email"
                label="Correo electrónico"
                type="email"
                prepend-inner-icon="mdi-email-outline"
                variant="outlined"
                class="mb-4"
                :rules="[rules.required, rules.email]"
                required
                bg-color="grey-lighten-5"
                rounded="lg"
              ></v-text-field>
              
              <v-text-field
                v-model="password"
                label="Contraseña"
                :type="showPassword ? 'text' : 'password'"
                prepend-inner-icon="mdi-lock-outline"
                :append-inner-icon="showPassword ? 'mdi-eye-outline' : 'mdi-eye-off-outline'"
                @click:append-inner="showPassword = !showPassword"
                variant="outlined"
                class="mb-6"
                :rules="[rules.required]"
                required
                bg-color="grey-lighten-5"
                rounded="lg"
              ></v-text-field>
              
              <v-btn
                type="submit"
                color="primary"
                size="large"
                block
                variant="elevated"
                :loading="loading"
                rounded="lg"
                class="text-h6 font-weight-medium"
                elevation="4"
              >
                <v-icon class="mr-2">mdi-login</v-icon>
                Iniciar Sesión
              </v-btn>
            </v-form>
            
            <!-- Divider decorativo -->
            <div class="d-flex align-center my-8">
              <v-divider class="flex-grow-1"></v-divider>
              <span class="px-4 text-grey text-body-2">O</span>
              <v-divider class="flex-grow-1"></v-divider>
            </div>
            
            <!-- Opciones adicionales -->
            <div class="text-center">
              <p class="text-body-2 mb-4">
                ¿No tienes cuenta?
                <v-btn
                  to="/register"
                  variant="text"
                  color="primary"
                  class="font-weight-bold"
                >
                  Crear cuenta ahora
                </v-btn>
              </p>
              
              <v-btn
                variant="text"
                color="grey-darken-1"
                size="small"
              >
                ¿Olvidaste tu contraseña?
              </v-btn>
            </div>
          </v-card-text>
          
          <!-- Footer con usuarios de prueba -->
          <v-card-text class="bg-grey-lighten-5 pa-4">
            <v-expansion-panels variant="accordion" class="elevation-0">
              <v-expansion-panel>
                <v-expansion-panel-title class="text-body-2 font-weight-medium">
                  <v-icon class="mr-2" color="info">mdi-information-outline</v-icon>
                  Usuarios de prueba
                </v-expansion-panel-title>
                <v-expansion-panel-text>
                  <div class="text-caption">
                    <div class="mb-2">
                      <strong>Correos disponibles:</strong>
                    </div>
                    <div class="ml-4">
                      <div>• admin@empresa.com</div>
                      <div>• rh@empresa.com</div>
                      <div>• dev@empresa.com</div>
                      <div>• sistemas@empresa.com</div>
                      <div>• limpieza@empresa.com</div>
                    </div>
                    <div class="mt-2">
                      <strong>Contraseña para todos:</strong> 12345
                    </div>
                  </div>
                </v-expansion-panel-text>
              </v-expansion-panel>
            </v-expansion-panels>
          </v-card-text>
        </v-card>
      </v-col>
      
      <!-- Tarjeta de información lateral (solo en pantallas grandes) -->
      <v-col cols="12" md="6" lg="5" class="d-none d-lg-block">
        <v-card elevation="8" class="pa-8 h-100 bg-gradient-to-br from-primary to-secondary">
          <div class="text-white text-center h-100 d-flex flex-column justify-center">
            <v-icon size="120" class="mb-6">mdi-domain</v-icon>
            <h2 class="text-h3 font-weight-bold mb-4">
              Empresa Tech
            </h2>
            <p class="text-h6 mb-6 opacity-90">
              Soluciones tecnológicas innovadoras para transformar tu negocio
            </p>
            
            <div class="mt-auto">
              <v-divider class="mb-6 opacity-50"></v-divider>
              <div class="d-flex justify-center gap-8">
                <div class="text-center">
                  <v-icon size="32" class="mb-2">mdi-shield-check-outline</v-icon>
                  <div class="text-body-2">Seguro</div>
                </div>
                <div class="text-center">
                  <v-icon size="32" class="mb-2">mdi-rocket-outline</v-icon>
                  <div class="text-body-2">Rápido</div>
                </div>
                <div class="text-center">
                  <v-icon size="32" class="mb-2">mdi-headset-outline</v-icon>
                  <div class="text-body-2">Soporte 24/7</div>
                </div>
              </div>
            </div>
          </div>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const loginForm = ref(null)
const email = ref('')
const password = ref('')
const showPassword = ref(false)
const loading = ref(false)

// Usuarios simulados
const users = [
  { email: "admin@empresa.com", password: "12345" },
  { email: "rh@empresa.com", password: "12345" },
  { email: "dev@empresa.com", password: "12345" },
  { email: "sistemas@empresa.com", password: "12345" },
  { email: "limpieza@empresa.com", password: "12345" }
]

// Datos personalizados para cada usuario
const getUserData = (email) => {
  const userData = {
    "admin@empresa.com": {
      nombres: "Carlos Alberto",
      apellidos: "Rodríguez Martínez",
      edad: 45,
      genero: "Masculino",
      estadoCivil: "Casado",
      fechaNacimiento: "15/03/1979",
      numeroEmpleado: "10012345",
      antiguedad: 8,
      departamento: "Administración",
      salario: 45000,
      seguroMedico: "IMSS",
      vacaciones: 20,
      derechoVehiculo: "SI",
      cajaAhorro: "SI",
      comedor: "Disponible",
      descuentosComercios: "SI",
      horaEntrada: "08:00 AM",
      horaSalida: "06:00 PM",
      area: "Administración"
    },
    "rh@empresa.com": {
      nombres: "María Fernanda",
      apellidos: "López Hernández",
      edad: 35,
      genero: "Femenino",
      estadoCivil: "Soltera",
      fechaNacimiento: "22/08/1989",
      numeroEmpleado: "20023456",
      antiguedad: 5,
      departamento: "RH",
      salario: 28000,
      seguroMedico: "IMSS",
      vacaciones: 15,
      derechoVehiculo: "NO",
      cajaAhorro: "SI",
      comedor: "Disponible",
      descuentosComercios: "SI",
      horaEntrada: "09:00 AM",
      horaSalida: "06:00 PM",
      area: "Recursos Humanos"
    },
    "dev@empresa.com": {
      nombres: "Roberto Alejandro",
      apellidos: "García Sánchez",
      edad: 28,
      genero: "Masculino",
      estadoCivil: "Soltero",
      fechaNacimiento: "10/11/1996",
      numeroEmpleado: "30034567",
      antiguedad: 3,
      departamento: "Dev",
      salario: 35000,
      seguroMedico: "IMSS",
      vacaciones: 12,
      derechoVehiculo: "NO",
      cajaAhorro: "SI",
      comedor: "Disponible",
      descuentosComercios: "SI",
      horaEntrada: "10:00 AM",
      horaSalida: "07:00 PM",
      area: "Desarrollo"
    },
    "sistemas@empresa.com": {
      nombres: "Ana Sofía",
      apellidos: "Ramírez Torres",
      edad: 32,
      genero: "Femenino",
      estadoCivil: "Casada",
      fechaNacimiento: "05/06/1992",
      numeroEmpleado: "40045678",
      antiguedad: 6,
      departamento: "Sistemas",
      salario: 32000,
      seguroMedico: "ISEM",
      vacaciones: 16,
      derechoVehiculo: "NO",
      cajaAhorro: "NO",
      comedor: "Disponible",
      descuentosComercios: "SI",
      horaEntrada: "09:00 AM",
      horaSalida: "06:00 PM",
      area: "Sistemas"
    },
    "limpieza@empresa.com": {
      nombres: "José Luis",
      apellidos: "Martínez González",
      edad: 52,
      genero: "Masculino",
      estadoCivil: "Casado",
      fechaNacimiento: "18/02/1972",
      numeroEmpleado: "50056789",
      antiguedad: 10,
      departamento: "Limpieza",
      salario: 18000,
      seguroMedico: "IMSS",
      vacaciones: 14,
      derechoVehiculo: "NO",
      cajaAhorro: "NO",
      comedor: "Disponible",
      descuentosComercios: "NO",
      horaEntrada: "07:00 AM",
      horaSalida: "03:00 PM",
      area: "Servicios Generales"
    }
  }
  
  return userData[email] || userData["admin@empresa.com"]
}

// Reglas de validación
const rules = {
  required: value => !!value || 'Este campo es requerido',
  email: value => {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return pattern.test(value) || 'Ingresa un correo válido'
  }
}

const handleLogin = async () => {
  const { valid } = await loginForm.value.validate()
  
  if (!valid) {
    return
  }
  
  loading.value = true
  
  // Simular proceso de login
  setTimeout(() => {
    const user = users.find(u => u.email === email.value && u.password === password.value)
    
    if (user) {
      // Login exitoso - guardar sesión y datos del usuario
      localStorage.setItem('isAuthenticated', 'true')
      localStorage.setItem('userEmail', user.email)
      localStorage.setItem('userData', JSON.stringify(getUserData(user.email)))
      alert('¡Inicio de sesión exitoso!')
      router.push('/dashboard')
    } else {
      // Login fallido
      alert('Correo o contraseña incorrectos')
    }
    
    loading.value = false
  }, 1000)
}
</script>

<style scoped>
.fill-height {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.bg-gradient-to-r {
  background: linear-gradient(to right, #1976D2, #424242);
}

.bg-gradient-to-br {
  background: linear-gradient(135deg, #1976D2, #424242);
}

.v-card {
  backdrop-filter: blur(10px);
}

.v-text-field {
  transition: all 0.3s ease;
}

.v-text-field:hover {
  transform: translateY(-2px);
}

.v-btn {
  transition: all 0.3s ease;
}

.v-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.15);
}

.v-expansion-panel {
  background-color: transparent !important;
}

.v-expansion-panel-text {
  background-color: #f5f5f5 !important;
}

.opacity-90 {
  opacity: 0.9;
}

.opacity-50 {
  opacity: 0.5;
}

.h-100 {
  height: 100%;
}

.gap-8 {
  gap: 2rem;
}

@media (max-width: 1280px) {
  .d-lg-block {
    display: none !important;
  }
}
</style>
