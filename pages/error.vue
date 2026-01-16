<template>
  <div class="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center">
    <h1 class="text-6xl font-bold text-blue-600 mb-4">{{ error.statusCode }}</h1>
    <p class="text-2xl text-gray-700 mb-8">
      {{ error.statusCode === 404 ? 'Page Not Found' : error.message }}
    </p>

    <NuxtLink
      to="/"
      class="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
    >
      Go back homes
    </NuxtLink>
  </div>
</template>

<script setup>
const props = defineProps({
  error: Object
})

const handleError = () => clearError({ redirect: '/' })
</script>
