<template>
  <div class="absolute right-4 bottom-4 flex flex-col gap-2 max-w-sm items-end">
    <div
      class="border-2 p-1 rounded-lg text-center bg-prifore"
      v-if="toastStore.overflow.length > 0"
    >
      {{ toastStore.overflow.length }} more...
    </div>
    <ToastPopup v-for="toast in toastStore.toasts" v-bind:key="toast.id" :toast="toast" />
  </div>
</template>

<script setup lang="ts">
import { toastStore } from "@/store/toast-store";
import ToastPopup from "./ToastPopup.vue";
</script>
