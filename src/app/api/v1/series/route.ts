import { prisma } from "@/lib/prisma";
import { json } from "@/lib/utils";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = Math.max(1, Number(searchParams.get("page") || 1));
    const limit = Math.min(100, Math.max(1, Number(searchParams.get("limit") || 20)));
    const q = searchParams.get("q")?.trim();
    const where = { type: "SERIES" as const, ...(q ? { title: { contains: q, mode: "insensitive" as const } } : {}) };
    const [items, total] = await Promise.all([
      prisma.media.findMany({ where, orderBy: { title: "asc" }, skip: (page - 1) * limit, take: limit, select: { id: true, externalId: true, title: true, overview: true, posterPath: true, backdropPath: true, language: true } }),
      prisma.media.count({ where }),
    ]);
    return json({ data: items, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
  } catch {
    return json({ error: "SERVICE_UNAVAILABLE", message: "Banco de dados indisponível ou não configurado." }, { status: 503 });
  }
}
