<template>
  <v-container fluid class="fill-height">
    <v-row justify="center" align="center" class="pa-4">
      <!-- Tarjeta de registro -->
      <v-col cols="12" sm="8" md="6" lg="4">
        <v-card elevation="12" class="overflow-hidden">
          <!-- Header con gradiente -->
          <div class="bg-gradient-to-r from-primary to-secondary pa-8 text-center">
            <v-icon size="80" color="white" class="mb-4">mdi-account-plus</v-icon>
            <h1 class="text-h4 font-weight-bold text-white mb-2">
              Crear Cuenta
            </h1>
            <p class="text-white opacity-90">
              Únete a nuestra plataforma hoy mismo
            </p>
          </div>
          
          <v-card-text class="pa-8">
            <v-form @submit.prevent="handleRegister" ref="registerForm">
              <v-text-field
                v-model="name"
                label="Nombre completo"
                prepend-inner-icon="mdi-account-outline"
                variant="outlined"
                class="mb-4"
                :rules="[rules.required]"
                required
                bg-color="grey-lighten-5"
                rounded="lg"
              ></v-text-field>
              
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
                class="mb-4"
                :rules="[rules.required, rules.minLength]"
                required
                bg-color="grey-lighten-5"
                rounded="lg"
              ></v-text-field>
              
              <v-text-field
                v-model="confirmPassword"
                label="Confirmar contraseña"
                :type="showConfirmPassword ? 'text' : 'password'"
                prepend-inner-icon="mdi-lock-check-outline"
                :append-inner-icon="showConfirmPassword ? 'mdi-eye-outline' : 'mdi-eye-off-outline'"
                @click:append-inner="showConfirmPassword = !showConfirmPassword"
                variant="outlined"
                class="mb-6"
                :rules="[rules.required, rules.passwordMatch]"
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
                <v-icon class="mr-2">mdi-account-plus</v-icon>
                Crear Cuenta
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
                ¿Ya tienes cuenta?
                <v-btn
                  to="/login"
                  variant="text"
                  color="primary"
                  class="font-weight-bold"
                >
                  Iniciar sesión ahora
                </v-btn>
              </p>
              
              <v-btn
                variant="text"
                color="grey-darken-1"
                size="small"
                prepend-icon="mdi-arrow-left"
                to="/"
              >
                Volver al inicio
              </v-btn>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
      
      <!-- Tarjeta de beneficios lateral (solo en pantallas grandes) -->
      <v-col cols="12" md="6" lg="5" class="d-none d-lg-block">
        <v-card elevation="8" class="pa-8 h-100 bg-gradient-to-br from-primary to-secondary">
          <div class="text-white text-center h-100 d-flex flex-column justify-center">
            <v-icon size="120" class="mb-6">mdi-account-group</v-icon>
            <h2 class="text-h3 font-weight-bold mb-4">
              Únete a Nosotros
            </h2>
            <p class="text-h6 mb-8 opacity-90">
              Descubre todos los beneficios que tenemos preparados para ti
            </p>
            
            <!-- Lista de beneficios -->
            <div class="mb-8">
              <v-row>
                <v-col cols="12">
                  <v-card class="bg-white bg-opacity-10 mb-3">
                    <v-card-text class="pa-4">
                      <div class="d-flex align-center">
                        <v-icon size="32" color="white" class="mr-4">mdi-check-circle-outline</v-icon>
                        <div class="text-body-2 font-weight-medium">Acceso a todas las funciones</div>
                      </div>
                    </v-card-text>
                  </v-card>
                </v-col>
                <v-col cols="12">
                  <v-card class="bg-white bg-opacity-10 mb-3">
                    <v-card-text class="pa-4">
                      <div class="d-flex align-center">
                        <v-icon size="32" color="white" class="mr-4">mdi-shield-check-outline</v-icon>
                        <div class="text-body-2 font-weight-medium">Seguridad garantizada</div>
                      </div>
                    </v-card-text>
                  </v-card>
                </v-col>
                <v-col cols="12">
                  <v-card class="bg-white bg-opacity-10 mb-3">
                    <v-card-text class="pa-4">
                      <div class="d-flex align-center">
                        <v-icon size="32" color="white" class="mr-4">mdi-headset</v-icon>
                        <div class="text-body-2 font-weight-medium">Soporte personalizado</div>
                      </div>
                    </v-card-text>
                  </v-card>
                </v-col>
                <v-col cols="12">
                  <v-card class="bg-white bg-opacity-10 mb-3">
                    <v-card-text class="pa-4">
                      <div class="d-flex align-center">
                        <v-icon size="32" color="white" class="mr-4">mdi-star-outline</v-icon>
                        <div class="text-body-2 font-weight-medium">Beneficios exclusivos</div>
                      </div>
                    </v-card-text>
                  </v-card>
                </v-col>
              </v-row>
            </div>
            
            <div class="mt-auto">
              <v-divider class="mb-6 opacity-50"></v-divider>
              <div class="text-center">
                <p class="text-body-2 opacity-90 mb-2">
                  Más de 50,000 usuarios ya se han registrado
                </p>
                <div class="d-flex justify-center gap-4">
                  <v-chip color="white" variant="outlined" size="small">
                    <v-icon class="mr-1" size="16">mdi-trending-up</v-icon>
                    98% Satisfacción
                  </v-chip>
                  <v-chip color="white" variant="outlined" size="small">
                    <v-icon class="mr-1" size="16">mdi-clock</v-icon>
                    Registro en 2 min
                  </v-chip>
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
const registerForm = ref(null)
const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const loading = ref(false)

// Reglas de validación
const rules = {
  required: value => !!value || 'Este campo es requerido',
  email: value => {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return pattern.test(value) || 'Ingresa un correo válido'
  },
  minLength: value => (value && value.length >= 6) || 'La contraseña debe tener al menos 6 caracteres',
  passwordMatch: value => value === password.value || 'Las contraseñas no coinciden'
}

const handleRegister = async () => {
  const { valid } = await registerForm.value.validate()
  
  if (!valid) {
    return
  }
  
  loading.value = true
  
  // Simular proceso de registro
  setTimeout(() => {
    alert('¡Cuenta creada exitosamente!')
    router.push('/login')
    loading.value = false
  }, 1500)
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

.opacity-90 {
  opacity: 0.9;
}

.opacity-50 {
  opacity: 0.5;
}

.h-100 {
  height: 100%;
}

.bg-white {
  background-color: white;
}

.bg-opacity-10 {
  background-color: rgba(255, 255, 255, 0.1);
}

.rounded-lg {
  border-radius: 8px;
}

@media (max-width: 1280px) {
  .d-lg-block {
    display: none !important;
  }
}

/* Animaciones adicionales */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.v-card {
  animation: fadeInUp 0.6s ease-out;
}

/* Efectos para las tarjetas de beneficios */
.bg-white.bg-opacity-10 {
  transition: all 0.3s ease;
}

.bg-white.bg-opacity-10:hover {
  background-color: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
}

/* Efectos para los chips */
.v-chip {
  transition: all 0.3s ease;
}

.v-chip:hover {
  transform: scale(1.05);
}
</style>
