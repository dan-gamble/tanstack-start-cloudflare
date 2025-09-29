import { createStart } from "@tanstack/react-start";
import { logMiddleware } from "~/middleware/logging";

export const startInstance = createStart(() => {
  return {
    functionMiddleware: [logMiddleware],
  }
})
