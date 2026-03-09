<template>
  <v-app>
    <Header />
    <v-main>
      <NuxtPage />
    </v-main>
  </v-app>
</template>

<script>
import Header from './components/Header.vue'

export default {
  components: {
    Header
  }
}
</script>
