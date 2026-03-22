import type { Toast } from "@/util/toast";
import { reactive } from "vue";

const MAX_TOASTS = 8;

export const toastStore = reactive({
  toasts: [] as Toast[],
  overflow: [] as Toast[],
  addToast(toast: Toast) {
    if (this.toasts.length >= MAX_TOASTS) {
      this.overflow.push(toast);
    } else {
      this.toasts.push(toast);
    }
  },
  removeToast(toast: Toast) {
    this.toasts = this.toasts.filter((t) => t.id !== toast.id);
    if (this.overflow.length > 0 && this.toasts.length < MAX_TOASTS) {
      const lastOverflowToast = this.overflow.pop()!;
      this.toasts.push(lastOverflowToast);
    }
  },
});
