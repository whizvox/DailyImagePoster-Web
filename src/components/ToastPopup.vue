<template>
  <div
    class="toast border-2 flex items-start gap-2 p-1 rounded-lg bg-prifore w-fit"
    :class="'border-' + props.toast.type + 'back'"
  >
    <div class="toast-icon self-center">
      <InfoIcon v-if="toast.type === 'info'" />
      <WarningIcon v-if="toast.type === 'warning'" />
      <ErrorIcon v-if="toast.type === 'error'" />
      <SuccessIcon v-if="toast.type === 'success'" />
    </div>
    <div>
      <div class="flex justify-between gap-2">
        <span class="text-2xl font-bold">{{ props.toast.title }}</span>
        <button type="button" class="toast-close rounded-full bg-prifore-muted" @click="removeSelf">
          <CloseIcon />
        </button>
      </div>
      <div class="max-h-96 overflow-y-auto">{{ props.toast.body }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { toastStore } from "@/store/toast-store";
import { Toast } from "@/util/toast";
import InfoIcon from "./icons/InfoIcon.vue";
import WarningIcon from "./icons/WarningIcon.vue";
import ErrorIcon from "./icons/ErrorIcon.vue";
import SuccessIcon from "./icons/SuccessIcon.vue";
import CloseIcon from "./icons/CloseIcon.vue";

const props = defineProps({
  toast: { type: Toast, required: true },
});

function removeSelf() {
  toastStore.removeToast(props.toast);
}
</script>
