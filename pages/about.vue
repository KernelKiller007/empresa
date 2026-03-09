<template>
  <v-container fluid class="pa-6">
    <v-card max-width="1200" class="mx-auto">
      <v-card-title class="text-h4 text-center pa-6 bg-primary text-white">
        Sobre Nosotros
      </v-card-title>
      
      <v-card-text class="pa-6">
        <!-- Título -->
        <v-card class="mb-6">
          <v-card-title class="text-h5 text-center pa-4">
            Empresa Tech
          </v-card-title>
          <v-card-text class="text-body-1 text-center">
            Somos una empresa líder en soluciones tecnológicas innovadoras, 
            dedicada a transformar ideas en realidad digital.
          </v-card-text>
        </v-card>

        <!-- Descripción de la empresa -->
        <v-card class="mb-6">
          <v-card-title class="text-h6 pa-4">
            <v-icon class="mr-2">mdi-information</v-icon>
            Descripción de la Empresa
          </v-card-title>
          <v-card-text class="text-body-1">
            Empresa Tech fue fundada con el objetivo de proporcionar soluciones 
            tecnológicas de vanguardia para empresas de todos los tamaños. 
            Contamos con un equipo de expertos apasionados por la tecnología 
            y comprometidos con la excelencia en cada proyecto.
          </v-card-text>
        </v-card>

        <!-- Misión -->
        <v-card class="mb-6">
          <v-card-title class="text-h6 pa-4">
            <v-icon class="mr-2">mdi-bullseye</v-icon>
            Misión
          </v-card-title>
          <v-card-text class="text-body-1">
            Nuestra misión es empoderar a las empresas con herramientas tecnológicas 
            innovadoras que impulsen su crecimiento y eficiencia, permitiéndoles 
            competir exitosamente en la era digital.
          </v-card-text>
        </v-card>

        <!-- Visión -->
        <v-card>
          <v-card-title class="text-h6 pa-4">
            <v-icon class="mr-2">mdi-eye</v-icon>
            Visión
          </v-card-title>
          <v-card-text class="text-body-1">
            Ser reconocidos como el socio tecnológico estratégico preferido 
            en América Latina, transformando negocios a través de soluciones 
            digitales que generen valor sostenible y crecimiento exponencial.
          </v-card-text>
        </v-card>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script setup>
// Page logic here if needed
</script>

<style scoped>
.v-card {
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}
</style>
