import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import pool from "@/lib/db";

// Guard: hanya admin yang boleh akses
async function isAdmin(): Promise<boolean> {
  try {
    const cookieStore = await cookies();
    const session = cookieStore.get("admin-session")?.value;
    if (!session) return false;
    JSON.parse(session);
    return true;
  } catch {
    return false;
  }
}

// Escape nilai SQL agar aman dimasukkan ke INSERT statement
function escapeValue(val: unknown): string {
  if (val === null || val === undefined) return "NULL";
  if (typeof val === "boolean") return val ? "TRUE" : "FALSE";
  if (typeof val === "number") return String(val);
  if (val instanceof Date) return `'${val.toISOString()}'`;
  if (typeof val === "object") return `'${JSON.stringify(val).replace(/'/g, "''")}'`;
  return `'${String(val).replace(/'/g, "''")}'`;
}

// Daftar tabel yang di-backup, urut sesuai dependency FK
const TABLES = [
  // CMS
  "users",
  "navbar_config",
  "headers",
  "footer_config",
  "main_portals",
  "portal_items",
  "services",
  "announcements",
  // FASIH
  "fasih_users",
  "fasih_sessions",
  "fasih_officers",
  "fasih_regions",
  "fasih_assignments",
  "fasih_region_status",
  "fasih_imports",
  "fasih_import_errors",
  "fasih_activity_logs",
];

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const lines: string[] = [];
    const stamp = new Date().toISOString().replace(/T/, "_").replace(/:/g, "").slice(0, 15);

    lines.push(`-- Pulau Pedia 3101 — Database Backup`);
    lines.push(`-- Generated: ${new Date().toISOString()}`);
    lines.push(`-- Tables: ${TABLES.join(", ")}`);
    lines.push(``);
    lines.push(`SET client_encoding = 'UTF8';`);
    lines.push(`SET standard_conforming_strings = on;`);
    lines.push(``);

    for (const table of TABLES) {
      // Ambil definisi kolom
      const colRes = await pool.query<{ column_name: string; data_type: string }>(
        `SELECT column_name, data_type
         FROM information_schema.columns
         WHERE table_schema = 'public' AND table_name = $1
         ORDER BY ordinal_position`,
        [table]
      );

      if (colRes.rows.length === 0) continue; // tabel tidak ada, skip

      const cols = colRes.rows.map((r) => r.column_name);

      // Ambil data
      const dataRes = await pool.query(`SELECT * FROM public.${table}`);

      lines.push(`-- ─────────────────────────────────────`);
      lines.push(`-- Table: ${table} (${dataRes.rows.length} rows)`);
      lines.push(`-- ─────────────────────────────────────`);
      lines.push(`TRUNCATE TABLE public.${table} RESTART IDENTITY CASCADE;`);

      if (dataRes.rows.length > 0) {
        const colList = cols.map((c) => `"${c}"`).join(", ");
        for (const row of dataRes.rows) {
          const values = cols.map((c) => escapeValue(row[c])).join(", ");
          lines.push(`INSERT INTO public.${table} (${colList}) VALUES (${values});`);
        }
      }

      lines.push(``);
    }

    lines.push(`-- End of backup`);

    const sql = lines.join("\n");
    const filename = `pulped_backup_${stamp}.sql`;

    return new Response(sql, {
      status: 200,
      headers: {
        "Content-Type": "application/octet-stream",
        "Content-Disposition": `attachment; filename="${filename}"`,
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("[BACKUP] failed:", message);
    return NextResponse.json(
      { error: "Backup gagal: " + message },
      { status: 500 }
    );
  }
}
