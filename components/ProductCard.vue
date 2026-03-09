<template>
  <v-card 
    height="450" 
    class="d-flex flex-column product-card"
    elevation="4"
    hover
  >
    <v-img
      :src="product.image"
      height="200"
      cover
      class="align-end"
    >
      <v-card-title class="text-white bg-black bg-opacity-50">
        {{ product.name }}
      </v-card-title>
    </v-img>
    
    <v-card-text class="flex-grow-1">
      <p class="text-body-1 mb-4">{{ product.description }}</p>
      <div class="text-h5 font-weight-bold text-primary">
        ${{ product.price.toLocaleString() }} MXN
      </div>
    </v-card-text>
    
    <v-card-actions class="pa-4">
      <v-btn 
        color="primary" 
        variant="elevated"
        block
        @click="$emit('show-details', product)"
      >
        Ver Detalles
      </v-btn>
    </v-card-actions>
  </v-card>
</template>

<script setup>
defineProps({
  product: {
    type: Object,
    required: true,
    default: () => ({})
  }
})

defineEmits(['show-details'])
</script>

<style scoped>
.product-card {
  transition: transform 0.3s ease;
}

.product-card:hover {
  transform: translateY(-5px);
}
</style>
