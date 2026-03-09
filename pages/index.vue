<template>
  <v-container fluid class="fill-height">
    <v-row justify="center" align="center" class="pa-4">
      <!-- Tarjeta principal -->
      <v-col cols="12" sm="8" md="6" lg="4">
        <v-card elevation="12" class="overflow-hidden">
          <!-- Header con gradiente -->
          <div class="bg-gradient-to-r from-primary to-secondary pa-8 text-center">
            <v-icon size="80" color="white" class="mb-4">mdi-domain</v-icon>
            <h1 class="text-h4 font-weight-bold text-white mb-2">
              Empresa Tech
            </h1>
            <p class="text-white opacity-90">
              Soluciones tecnológicas innovadoras para tu negocio
            </p>
          </div>
          
          <v-card-text class="pa-8">
            <!-- Mensaje principal -->
            <div class="text-center mb-8">
              <p class="text-h6 mb-4 font-weight-medium">
                Ingresa tus credenciales para acceder al sistema
              </p>
              <p class="text-body-1 text-grey-darken-1">
                Únete a nuestra plataforma y descubre todas las herramientas que tenemos para ti
              </p>
            </div>
            
            <!-- Botones de acción -->
            <div class="d-flex flex-column gap-3 mb-8">
              <v-btn
                size="large"
                color="primary"
                variant="elevated"
                to="/login"
                prepend-icon="mdi-login"
                rounded="lg"
                class="text-h6 font-weight-medium"
                elevation="4"
              >
                Iniciar Sesión
              </v-btn>
              
              <v-btn
                size="large"
                color="secondary"
                variant="outlined"
                to="/register"
                prepend-icon="mdi-account-plus"
                rounded="lg"
                class="text-h6 font-weight-medium"
              >
                Crear Cuenta
              </v-btn>
            </div>
            
            <!-- Divider decorativo -->
            <div class="d-flex align-center my-8">
              <v-divider class="flex-grow-1"></v-divider>
              <span class="px-4 text-grey text-body-2">Información</span>
              <v-divider class="flex-grow-1"></v-divider>
            </div>
            
            <!-- Tarjeta de usuarios de prueba -->
            <v-card variant="outlined" class="bg-blue-grey-lighten-5">
              <v-card-text class="pa-4">
                <div class="d-flex align-center mb-3">
                  <v-icon color="info" class="mr-2">mdi-information-outline</v-icon>
                  <span class="font-weight-medium">Usuarios de prueba disponibles</span>
                </div>
                
                <div class="bg-white rounded-lg pa-3 mb-3">
                  <div class="text-caption font-weight-medium text-grey-darken-2 mb-2">
                    Correos de prueba:
                  </div>
                  <div class="d-flex flex-column gap-1">
                    <div class="d-flex align-center">
                      <v-icon size="16" color="success" class="mr-2">mdi-check-circle</v-icon>
                      <span class="text-body-2">admin@empresa.com</span>
                    </div>
                    <div class="d-flex align-center">
                      <v-icon size="16" color="success" class="mr-2">mdi-check-circle</v-icon>
                      <span class="text-body-2">rh@empresa.com</span>
                    </div>
                    <div class="d-flex align-center">
                      <v-icon size="16" color="success" class="mr-2">mdi-check-circle</v-icon>
                      <span class="text-body-2">dev@empresa.com</span>
                    </div>
                    <div class="d-flex align-center">
                      <v-icon size="16" color="success" class="mr-2">mdi-check-circle</v-icon>
                      <span class="text-body-2">sistemas@empresa.com</span>
                    </div>
                    <div class="d-flex align-center">
                      <v-icon size="16" color="success" class="mr-2">mdi-check-circle</v-icon>
                      <span class="text-body-2">limpieza@empresa.com</span>
                    </div>
                  </div>
                </div>
                
                <div class="bg-primary-lighten-1 rounded-lg pa-3 text-center">
                  <div class="text-caption font-weight-medium text-white mb-1">
                    Contraseña para todos los usuarios:
                  </div>
                  <div class="text-h6 font-weight-bold text-white">
                    12345
                  </div>
                </div>
              </v-card-text>
            </v-card>
          </v-card-text>
        </v-card>
      </v-col>
      
      <!-- Tarjeta de características lateral (solo en pantallas grandes) -->
      <v-col cols="12" md="6" lg="5" class="d-none d-lg-block">
        <v-card elevation="8" class="pa-8 h-100 bg-gradient-to-br from-primary to-secondary">
          <div class="text-white text-center h-100 d-flex flex-column justify-center">
            <v-icon size="120" class="mb-6">mdi-rocket-launch</v-icon>
            <h2 class="text-h3 font-weight-bold mb-4">
              Potencia tu Negocio
            </h2>
            <p class="text-h6 mb-8 opacity-90">
              Descubre nuestras soluciones tecnológicas diseñadas para impulsar tu crecimiento
            </p>
            
            <!-- Características principales -->
            <div class="mb-8">
              <v-row>
                <v-col cols="12" sm="6">
                  <v-card class="bg-white bg-opacity-10 mb-4" height="120">
                    <v-card-text class="text-center pa-4">
                      <v-icon size="40" color="white" class="mb-2">mdi-shield-check-outline</v-icon>
                      <div class="text-body-2 font-weight-medium">Seguridad Máxima</div>
                    </v-card-text>
                  </v-card>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-card class="bg-white bg-opacity-10 mb-4" height="120">
                    <v-card-text class="text-center pa-4">
                      <v-icon size="40" color="white" class="mb-2">mdi-lightning-bolt</v-icon>
                      <div class="text-body-2 font-weight-medium">Alto Rendimiento</div>
                    </v-card-text>
                  </v-card>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-card class="bg-white bg-opacity-10 mb-4" height="120">
                    <v-card-text class="text-center pa-4">
                      <v-icon size="40" color="white" class="mb-2">mdi-headset</v-icon>
                      <div class="text-body-2 font-weight-medium">Soporte 24/7</div>
                    </v-card-text>
                  </v-card>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-card class="bg-white bg-opacity-10 mb-4" height="120">
                    <v-card-text class="text-center pa-4">
                      <v-icon size="40" color="white" class="mb-2">mdi-chart-line</v-icon>
                      <div class="text-body-2 font-weight-medium">Análisis Avanzado</div>
                    </v-card-text>
                  </v-card>
                </v-col>
              </v-row>
            </div>
            
            <div class="mt-auto">
              <v-divider class="mb-6 opacity-50"></v-divider>
              <div class="text-center">
                <p class="text-body-2 opacity-90 mb-2">
                  Más de 10,000 empresas confían en nosotros
                </p>
                <div class="d-flex justify-center gap-4">
                  <v-chip color="white" variant="outlined" size="small">
                    <v-icon class="mr-1" size="16">mdi-star</v-icon>
                    4.9/5
                  </v-chip>
                  <v-chip color="white" variant="outlined" size="small">
                    <v-icon class="mr-1" size="16">mdi-trophy</v-icon>
                    #1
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
// Home page logic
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
  transition: transform 0.3s ease;
}

.v-card:hover {
  transform: translateY(-4px);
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

.gap-3 {
  gap: 0.75rem;
}

.gap-1 {
  gap: 0.25rem;
}

.gap-4 {
  gap: 1rem;
}

.bg-white {
  background-color: white;
}

.bg-opacity-10 {
  background-color: rgba(255, 255, 255, 0.1);
}

.bg-blue-grey-lighten-5 {
  background-color: #ECEFF1;
}

.bg-primary-lighten-1 {
  background-color: #1976D2;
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

/* Efectos para las tarjetas de características */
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
