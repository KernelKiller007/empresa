<template>
  <v-card width="450" height="450" elevation="4" class="benefits-card">
    <v-card-title class="d-flex align-center pa-4 bg-success text-white">
      <v-icon size="25" class="mr-2">mdi-gift</v-icon>
      Beneficios
    </v-card-title>
    
    <v-card-text class="pa-4">
      <v-list>
        <v-list-item>
          <v-list-item-title><strong>Seguro médico:</strong></v-list-item-title>
          <v-list-item-subtitle>{{ userData.seguroMedico || 'N/A' }}</v-list-item-subtitle>
          <template v-slot:append>
            <v-icon color="success">mdi-check-circle</v-icon>
          </template>
        </v-list-item>
        
        <v-list-item>
          <v-list-item-title><strong>Vacaciones:</strong></v-list-item-title>
          <v-list-item-subtitle>{{ userData.vacaciones || 'N/A' }} días</v-list-item-subtitle>
          <template v-slot:append>
            <v-icon color="success">mdi-check-circle</v-icon>
          </template>
        </v-list-item>
        
        <v-list-item>
          <v-list-item-title><strong>Derecho a vehículo:</strong></v-list-item-title>
          <v-list-item-subtitle>{{ userData.derechoVehiculo || 'NO' }}</v-list-item-subtitle>
          <template v-slot:append>
            <v-icon :color="userData.derechoVehiculo === 'SI' ? 'success' : 'error'">
              {{ userData.derechoVehiculo === 'SI' ? 'mdi-check-circle' : 'mdi-close-circle' }}
            </v-icon>
          </template>
        </v-list-item>
        
        <v-list-item>
          <v-list-item-title><strong>Caja de ahorro:</strong></v-list-item-title>
          <v-list-item-subtitle>{{ userData.cajaAhorro || 'NO' }}</v-list-item-subtitle>
          <template v-slot:append>
            <v-icon :color="userData.cajaAhorro === 'SI' ? 'success' : 'error'">
              {{ userData.cajaAhorro === 'SI' ? 'mdi-check-circle' : 'mdi-close-circle' }}
            </v-icon>
          </template>
        </v-list-item>
        
        <v-list-item>
          <v-list-item-title><strong>Comedor:</strong></v-list-item-title>
          <v-list-item-subtitle>{{ userData.comedor || 'NO' }}</v-list-item-subtitle>
          <template v-slot:append>
            <v-icon color="success">mdi-check-circle</v-icon>
          </template>
        </v-list-item>
        
        <v-list-item>
          <v-list-item-title><strong>Descuentos de comercios:</strong></v-list-item-title>
          <v-list-item-subtitle>{{ userData.descuentosComercios || 'NO' }}</v-list-item-subtitle>
          <template v-slot:append>
            <v-icon :color="userData.descuentosComercios === 'SI' ? 'success' : 'error'">
              {{ userData.descuentosComercios === 'SI' ? 'mdi-check-circle' : 'mdi-close-circle' }}
            </v-icon>
          </template>
        </v-list-item>
      </v-list>
    </v-card-text>
    
    <v-card-actions class="pa-4">
      <v-btn 
        color="success" 
        variant="elevated"
        block
        @click="$emit('view-details')"
      >
        Ver Detalles
      </v-btn>
    </v-card-actions>
  </v-card>
</template>

<script setup>
defineProps({
  userData: {
    type: Object,
    required: true,
    default: () => ({})
  }
})

defineEmits(['view-details'])
</script>

<style scoped>
.benefits-card {
  transition: transform 0.3s ease;
}

.benefits-card:hover {
  transform: translateY(-2px);
}
</style>
