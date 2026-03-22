<template>
  <h2>Toasts</h2>
  <div class="formgroup mb-3">
    <label for="debug-toast-title">Title</label>
    <input type="text" id="debug-toast-title" v-model="debugTitle" />
  </div>
  <div class="formgroup mb-3">
    <label for="debug-toast-body">Body</label>
    <input type="text" id="debug-toast-body" v-model="debugBody" />
  </div>
  <div class="flex">
    <button type="button" @click="() => createToast('success')">Create Success Toast</button>
    <button type="button" @click="() => createToast('info')">Create Info Toast</button>
    <button type="button" @click="() => createToast('warning')">Create Warning Toast</button>
    <button type="button" @click="() => createToast('error')">Create Error Toast</button>
  </div>
</template>

<script setup lang="ts">
import { toastStore } from "@/store/toast-store";
import { Toast, type ToastType } from "@/util/toast";
import { ref } from "vue";

const debugTitle = ref("Toast Title");
const debugBody = ref("Toast body text.");

function createToast(type: ToastType) {
  toastStore.addToast(new Toast(debugTitle.value, debugBody.value, type));
}
</script>
