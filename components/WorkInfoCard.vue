<template>
  <v-card width="450" height="450" elevation="4" class="work-info-card">
    <v-card-title class="d-flex align-center pa-4 bg-secondary text-white">
      <v-icon size="25" class="mr-2">mdi-briefcase</v-icon>
      Años en la empresa
    </v-card-title>
    
    <v-card-text class="pa-4">
      <v-list>
        <v-list-item>
          <v-list-item-title><strong>Número de empleado:</strong></v-list-item-title>
          <v-list-item-subtitle>{{ userData.numeroEmpleado || 'N/A' }}</v-list-item-subtitle>
        </v-list-item>
        
        <v-list-item>
          <v-list-item-title><strong>Antigüedad:</strong></v-list-item-title>
          <v-list-item-subtitle>{{ userData.antiguedad || 'N/A' }} años</v-list-item-subtitle>
        </v-list-item>
        
        <v-list-item>
          <v-list-item-title><strong>Departamento:</strong></v-list-item-title>
          <v-list-item-subtitle>{{ userData.departamento || 'N/A' }}</v-list-item-subtitle>
        </v-list-item>
        
        <v-list-item>
          <v-list-item-title><strong>Salario:</strong></v-list-item-title>
          <v-list-item-subtitle>${{ (userData.salario || 0).toLocaleString() }} MXN</v-list-item-subtitle>
        </v-list-item>
      </v-list>
      
      <v-divider class="my-4"></v-divider>
      
      <div class="text-center">
        <v-chip color="success" size="large">
          <v-icon class="mr-2">mdi-star</v-icon>
          Empleado Activo
        </v-chip>
      </div>
    </v-card-text>
    
    <v-card-actions class="pa-4">
      <v-btn 
        color="secondary" 
        variant="elevated"
        block
        @click="$emit('view-history')"
      >
        Ver Historial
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

defineEmits(['view-history'])
</script>

<style scoped>
.work-info-card {
  transition: transform 0.3s ease;
}

.work-info-card:hover {
  transform: translateY(-2px);
}
</style>
