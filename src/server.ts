import handler from "@tanstack/react-start/server-entry";

export default {
  fetch(request) {
    console.log(request.url);

    return handler.fetch(request);
  },
} satisfies ExportedHandler<Env>;
