<template>
  <div class="flex">
    <header class="w-3xs">
      <nav class="bg-priback text-prifore flex flex-col gap-3 h-svh justify-center px-4">
        <RouterLink class="naventry" to="/settings">Settings</RouterLink>
        <RouterLink class="naventry" to="/create">Create</RouterLink>
        <RouterLink class="naventry" to="/view">View Posts</RouterLink>
        <RouterLink class="naventry" to="/archive">Archive</RouterLink>
        <RouterLink class="naventry" to="/help">Help</RouterLink>
        <RouterLink class="naventry" to="/debug">Debug</RouterLink>
      </nav>
    </header>
    <main class="container p-4">
      <RouterView />
    </main>
  </div>
  <ToastContainer />
</template>

<script setup lang="ts">
import { RouterLink, RouterView } from "vue-router";
import ToastContainer from "./components/ToastContainer.vue";
</script>

<style scoped>
@reference "./assets/main.css";

.naventry {
  @apply bg-secback p-4 rounded-2xl px-7 hover:bg-secfore hover:text-secback;
}
</style>
