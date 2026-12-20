import { json } from "@/lib/utils";

export async function GET() {
  return json({
    openapi: "3.1.0",
    info: { title: "MegaEmbed API", version: "1.0.0", description: "API de catálogo e embeds para fontes audiovisuais autorizadas." },
    servers: [{ url: "/api/v1" }],
    paths: {
      "/movies": { get: { summary: "Listar filmes", parameters: [{ name: "page", in: "query", schema: { type: "integer", default: 1 } }, { name: "limit", in: "query", schema: { type: "integer", default: 20, maximum: 100 } }, { name: "q", in: "query", schema: { type: "string" } }], responses: { "200": { description: "Lista paginada" }, "503": { description: "Banco indisponível" } } } },
      "/series": { get: { summary: "Listar séries", responses: { "200": { description: "Lista paginada" }, "503": { description: "Banco indisponível" } } } }
    }
  });
}
