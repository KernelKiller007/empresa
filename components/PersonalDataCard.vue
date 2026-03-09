<template>
  <v-card width="450" height="450" elevation="4" class="personal-data-card">
    <v-card-title class="d-flex align-center pa-4 bg-primary text-white">
      <v-icon size="25" class="mr-2">mdi-account</v-icon>
      Datos personales
    </v-card-title>
    
    <v-card-text class="pa-4">
      <div v-if="showData">
        <v-list>
          <v-list-item>
            <v-list-item-title><strong>Nombres:</strong></v-list-item-title>
            <v-list-item-subtitle>{{ userData.nombres || 'N/A' }}</v-list-item-subtitle>
          </v-list-item>
          
          <v-list-item>
            <v-list-item-title><strong>Apellidos:</strong></v-list-item-title>
            <v-list-item-subtitle>{{ userData.apellidos || 'N/A' }}</v-list-item-subtitle>
          </v-list-item>
          
          <v-list-item>
            <v-list-item-title><strong>Edad:</strong></v-list-item-title>
            <v-list-item-subtitle>{{ userData.edad || 'N/A' }} años</v-list-item-subtitle>
          </v-list-item>
          
          <v-list-item>
            <v-list-item-title><strong>Género:</strong></v-list-item-title>
            <v-list-item-subtitle>{{ userData.genero || 'N/A' }}</v-list-item-subtitle>
          </v-list-item>
          
          <v-list-item>
            <v-list-item-title><strong>Estado Civil:</strong></v-list-item-title>
            <v-list-item-subtitle>{{ userData.estadoCivil || 'N/A' }}</v-list-item-subtitle>
          </v-list-item>
          
          <v-list-item>
            <v-list-item-title><strong>Fecha de Nacimiento:</strong></v-list-item-title>
            <v-list-item-subtitle>{{ userData.fechaNacimiento || 'N/A' }}</v-list-item-subtitle>
          </v-list-item>
        </v-list>
      </div>
      
      <div v-else class="text-center pa-8">
        <v-icon size="64" color="grey-lighten-1">mdi-account-question</v-icon>
        <p class="mt-4 text-grey">Presiona el botón para ver tus datos</p>
      </div>
    </v-card-text>
    
    <v-card-actions class="pa-4">
      <v-btn 
        color="primary" 
        variant="elevated"
        block
        @click="$emit('toggle-data')"
      >
        {{ showData ? 'Ocultar' : 'Visualizar' }}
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
  },
  showData: {
    type: Boolean,
    default: false
  }
})

defineEmits(['toggle-data'])
</script>

<style scoped>
.personal-data-card {
  transition: transform 0.3s ease;
}

.personal-data-card:hover {
  transform: translateY(-2px);
}
</style>
