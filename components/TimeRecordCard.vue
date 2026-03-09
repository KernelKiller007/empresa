<template>
  <v-card width="450" height="450" elevation="4" class="time-record-card">
    <v-card-title class="d-flex align-center pa-4 bg-info text-white">
      <v-icon size="25" class="mr-2">mdi-clock</v-icon>
      Registro de salida
    </v-card-title>
    
    <v-card-text class="pa-4">
      <v-list>
        <v-list-item>
          <v-list-item-title><strong>Hora de entrada:</strong></v-list-item-title>
          <v-list-item-subtitle>{{ userData.horaEntrada || 'N/A' }}</v-list-item-subtitle>
        </v-list-item>
        
        <v-list-item>
          <v-list-item-title><strong>Hora de salida:</strong></v-list-item-title>
          <v-list-item-subtitle>{{ userData.horaSalida || 'N/A' }}</v-list-item-subtitle>
        </v-list-item>
        
        <v-list-item>
          <v-list-item-title><strong>Nombre:</strong></v-list-item-title>
          <v-list-item-subtitle>{{ userData.nombres || 'N/A' }}</v-list-item-subtitle>
        </v-list-item>
        
        <v-list-item>
          <v-list-item-title><strong>Apellido:</strong></v-list-item-title>
          <v-list-item-subtitle>{{ userData.apellidos || 'N/A' }}</v-list-item-subtitle>
        </v-list-item>
        
        <v-list-item>
          <v-list-item-title><strong>Área:</strong></v-list-item-title>
          <v-list-item-subtitle>{{ userData.area || 'N/A' }}</v-list-item-subtitle>
        </v-list-item>
        
        <v-list-item>
          <v-list-item-title><strong>Número de empleado:</strong></v-list-item-title>
          <v-list-item-subtitle>{{ userData.numeroEmpleado || 'N/A' }}</v-list-item-subtitle>
        </v-list-item>
      </v-list>
      
      <v-divider class="my-4"></v-divider>
      
      <div class="text-center">
        <v-chip color="info" size="large">
          <v-icon class="mr-2">mdi-clock-outline</v-icon>
          9 horas trabajadas
        </v-chip>
      </div>
    </v-card-text>
    
    <v-card-actions class="pa-4">
      <v-btn 
        color="info" 
        variant="elevated"
        block
        @click="$emit('register-exit')"
      >
        Registrar Salida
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

defineEmits(['register-exit'])
</script>

<style scoped>
.time-record-card {
  transition: transform 0.3s ease;
}

.time-record-card:hover {
  transform: translateY(-2px);
}
</style>
