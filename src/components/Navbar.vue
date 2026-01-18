<template>
  <nav>
    <div class="relative w-full p-4 bg-gray-600 shadow-xl flex justify-center border-b border-yellow-400 text-white">
      <h1 class="text-3xl text-yellow-400 text-center font-bold relative">
        Vex
      </h1>
      <h1 class="text-3xl text-white text-center font-bold relative">el</h1>

      <button @click="isOpen = !isOpen" class="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 focus:outline-none">
        <svg v-if="!isOpen" xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24"
          stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
        <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24"
          stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
    <div>
      <transition name="dropdown">
        <div v-if="isOpen"
          class="absolute w-full text-white bg-gray-600 backdrop-blur-md shadow-lg flex flex-col gap-4 px-6 py-6 text-lg z-10">
          <router-link @click="close" to="/" class="hover:text-yellow-200 transition">Convert video</router-link>
          <router-link @click="close" to="/Compress" class="hover:text-yellow-200 transition">Compress
            video</router-link>
        </div>
      </transition>
    </div>
  </nav>
</template>

<script setup>
import { ref } from "vue";

const isOpen = ref(false);
const close = () => (isOpen.value = false);
</script>

<style>
.dropdown-enter-active,
.dropdown-leave-active {
  transition: all 0.25s ease;
}

.dropdown-enter-from {
  opacity: 0;
  transform: translateY(-10px);
}

.dropdown-enter-to {
  opacity: 1;
  transform: translateY(0);
}

.dropdown-leave-from {
  opacity: 1;
  transform: translateY(0);
}

.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
