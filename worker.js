import { api } from "./api.js";

export default {
  async fetch(request, env) {
    const caminho = new URL(request.url).pathname;
    if (caminho === "/api" || caminho.startsWith("/api/")) {
      const rota = caminho.slice(5).split("/").filter(Boolean);
      return api(request, env, rota.length ? rota : [""]);
    }
    return env.ASSETS.fetch(request);
  }
};
