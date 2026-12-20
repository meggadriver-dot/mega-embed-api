import { json } from "@/lib/utils";

export async function GET() {
  return json({
    status: "ok",
    service: "mega-embed-api",
    timestamp: new Date().toISOString(),
    databaseConfigured: Boolean(process.env.DATABASE_URL),
  });
}
