import { v4 as uuivv4 } from "uuid";

type ToastType = "info" | "error" | "warning" | "success";

class Toast {
  readonly id: string;
  readonly title: string;
  readonly body: string;
  readonly type: ToastType;

  constructor(title: string, body: string, type: ToastType) {
    this.id = uuivv4();
    this.title = title;
    this.body = body;
    this.type = type;
  }
}

export { type ToastType, Toast };
