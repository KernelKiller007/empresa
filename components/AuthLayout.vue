<template>
  <v-container fluid class="fill-height">
    <v-row justify="center" align="center" class="pa-4">
      <!-- Tarjeta principal de autenticación -->
      <v-col cols="12" sm="8" md="6" lg="4">
        <v-card elevation="12" class="overflow-hidden auth-card">
          <!-- Header con gradiente -->
          <div class="bg-gradient-to-r from-primary to-secondary pa-8 text-center">
            <v-icon size="80" color="white" class="mb-4">{{ icon }}</v-icon>
            <h1 class="text-h4 font-weight-bold text-white mb-2">
              {{ title }}
            </h1>
            <p class="text-white opacity-90">
              {{ subtitle }}
            </p>
          </div>
          
          <v-card-text class="pa-8">
            <!-- Slot para el formulario -->
            <slot></slot>
            
            <!-- Divider decorativo -->
            <div class="d-flex align-center my-8">
              <v-divider class="flex-grow-1"></v-divider>
              <span class="px-4 text-grey text-body-2">O</span>
              <v-divider class="flex-grow-1"></v-divider>
            </div>
            
            <!-- Opciones adicionales -->
            <div class="text-center">
              <p class="text-body-2 mb-4">
                {{ footerText }}
                <v-btn
                  :to="footerLink"
                  variant="text"
                  color="primary"
                  class="font-weight-bold"
                >
                  {{ footerAction }}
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
      
      <!-- Tarjeta lateral informativa (solo en pantallas grandes) -->
      <v-col cols="12" md="6" lg="5" class="d-none d-lg-block">
        <v-card elevation="8" class="pa-8 h-100 bg-gradient-to-br from-primary to-secondary">
          <div class="text-white text-center h-100 d-flex flex-column justify-center">
            <v-icon size="120" class="mb-6">{{ sideIcon }}</v-icon>
            <h2 class="text-h3 font-weight-bold mb-4">
              {{ sideTitle }}
            </h2>
            <p class="text-h6 mb-8 opacity-90">
              {{ sideDescription }}
            </p>
            
            <!-- Contenido adicional del lado -->
            <div class="mb-8">
              <slot name="sideContent"></slot>
            </div>
            
            <div class="mt-auto">
              <v-divider class="mb-6 opacity-50"></v-divider>
              <div class="text-center">
                <p class="text-body-2 opacity-90 mb-2">
                  {{ sideFooter }}
                </p>
                <div class="d-flex justify-center gap-4">
                  <v-chip color="white" variant="outlined" size="small">
                    <v-icon class="mr-1" size="16">{{ chip1Icon }}</v-icon>
                    {{ chip1Text }}
                  </v-chip>
                  <v-chip color="white" variant="outlined" size="small">
                    <v-icon class="mr-1" size="16">{{ chip2Icon }}</v-icon>
                    {{ chip2Text }}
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
defineProps({
  title: {
    type: String,
    required: true
  },
  subtitle: {
    type: String,
    required: true
  },
  icon: {
    type: String,
    required: true
  },
  sideTitle: {
    type: String,
    required: true
  },
  sideDescription: {
    type: String,
    required: true
  },
  sideIcon: {
    type: String,
    required: true
  },
  sideFooter: {
    type: String,
    required: true
  },
  chip1Text: {
    type: String,
    required: true
  },
  chip1Icon: {
    type: String,
    required: true
  },
  chip2Text: {
    type: String,
    required: true
  },
  chip2Icon: {
    type: String,
    required: true
  },
  footerText: {
    type: String,
    required: true
  },
  footerLink: {
    type: String,
    required: true
  },
  footerAction: {
    type: String,
    required: true
  }
})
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

.auth-card {
  backdrop-filter: blur(10px);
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

.gap-4 {
  gap: 1rem;
}

.bg-white {
  background-color: white;
}

.bg-opacity-10 {
  background-color: rgba(255, 255, 255, 0.1);
}

@media (max-width: 1280px) {
  .d-lg-block {
    display: none !important;
  }
}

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

.auth-card {
  animation: fadeInUp 0.6s ease-out;
}

.bg-white.bg-opacity-10 {
  transition: all 0.3s ease;
}

.bg-white.bg-opacity-10:hover {
  background-color: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
}

.v-chip {
  transition: all 0.3s ease;
}

.v-chip:hover {
  transform: scale(1.05);
}
</style>
