<script setup lang="ts">
import PalettePicker from "./components/PalettePicker.vue";
import ThemeToggle from "./components/ThemeToggle.vue";
</script>

<template>
  <div>
    <PalettePicker />
    <ThemeToggle />
    <router-view />
  </div>
</template>

<style scoped></style>
