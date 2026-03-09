<template>
  <v-container fluid class="pa-6">
    <h1 class="text-h3 text-center mb-8">Nuestros Productos</h1>
    
    <v-row>
      <v-col 
        v-for="product in products" 
        :key="product.id"
        cols="12" 
        sm="6" 
        md="4"
        lg="4"
      >
        <ProductCard 
          :product="product"
          @show-details="showProductDetails"
        />
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import ProductCard from '~/components/ProductCard.vue'

const products = ref([
  {
    id: 1,
    name: 'Laptop Pro Max',
    description: 'Potente laptop con procesador de última generación, 16GB RAM y 512GB SSD. Ideal para profesionales y creadores.',
    price: 25999,
    image: 'https://picsum.photos/seed/laptop1/400/300.jpg'
  },
  {
    id: 2,
    name: 'Smartphone Ultra',
    description: 'Teléfono inteligente con cámara de 108MP, pantalla AMOLED de 6.7 pulgadas y batería de 5000mAh.',
    price: 18999,
    image: 'https://picsum.photos/seed/phone1/400/300.jpg'
  },
  {
    id: 3,
    name: 'Tablet Creative',
    description: 'Tablet de 11 pulgadas con stylus incluido, perfecta para diseño digital y productividad.',
    price: 12999,
    image: 'https://picsum.photos/seed/tablet1/400/300.jpg'
  },
  {
    id: 4,
    name: 'Smartwatch Sport',
    description: 'Reloj inteligente con monitor cardíaco, GPS y resistencia al agua. Hasta 7 días de batería.',
    price: 4999,
    image: 'https://picsum.photos/seed/watch1/400/300.jpg'
  },
  {
    id: 5,
    name: 'Auriculares Pro',
    description: 'Auriculares inalámbricos con cancelación de ruido activa y calidad de audio premium.',
    price: 3499,
    image: 'https://picsum.photos/seed/headphones1/400/300.jpg'
  },
  {
    id: 6,
    name: 'Cámara 4K',
    description: 'Cámara mirrorless con grabación 4K a 60fps, estabilización de imagen y Wi-Fi integrado.',
    price: 22999,
    image: 'https://picsum.photos/seed/camera1/400/300.jpg'
  }
])

const showProductDetails = (product) => {
  alert(`Detalles del producto: ${product.name}\n\n${product.description}\n\nPrecio: $${product.price.toLocaleString()} MXN`)
}
</script>

<style scoped>
.v-card {
  transition: transform 0.3s ease;
}

.v-card:hover {
  transform: translateY(-5px);
}
</style>
