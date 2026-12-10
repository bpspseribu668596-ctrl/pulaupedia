"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Bell,
  Layout,
  ArrowRight,
  Settings,
  Database,
  Download,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

const menuItems = [
  {
    title: "Landing Page",
    description: "Kelola seluruh bagian halaman depan: navbar, header, main portal, services, dan footer — urut sesuai tampilan publik.",
    href: "/admin/landing-page",
    icon: Layout,
  },
  {
    title: "Announcement",
    description: "Kelola pengumuman dan berita penting yang ditampilkan di halaman utama.",
    href: "/admin/announcement",
    icon: Bell,
  },
];

export default function AdminDashboard() {
  const [backupState, setBackupState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [backupError, setBackupError] = useState<string | null>(null);

  const handleBackup = async () => {
    setBackupState("loading");
    setBackupError(null);
    try {
      const res = await fetch("/api/admin/backup");
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Backup gagal");
      }
      // Trigger download
      const blob = await res.blob();
      const disposition = res.headers.get("Content-Disposition") ?? "";
      const match = disposition.match(/filename="(.+?)"/);
      const filename = match?.[1] ?? "backup.sql";
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
      setBackupState("success");
      setTimeout(() => setBackupState("idle"), 4000);
    } catch (err) {
      setBackupError(err instanceof Error ? err.message : "Backup gagal");
      setBackupState("error");
      setTimeout(() => setBackupState("idle"), 5000);
    }
  };
  return (
    <div className="space-y-8">
      {/* Page header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500">
          Selamat datang di Admin CMS Pulau Pedia. Pilih menu untuk mulai mengelola konten.
        </p>
      </div>

      {/* Stats strip — icon kecil dengan brand accent */}
      <div className="grid grid-cols-2 gap-3">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.href}
              className="rounded-xl border border-gray-100 bg-white p-4 flex flex-col items-center gap-2"
            >
              <div className="w-9 h-9 rounded-lg bg-[#D83F3F]/10 flex items-center justify-center">
                <Icon className="w-5 h-5 text-[#D83F3F]" />
              </div>
              <span className="text-xs font-semibold text-center leading-tight text-gray-700">
                {item.title}
              </span>
            </div>
          );
        })}
      </div>

      {/* Menu grid */}
      <div>
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
          Menu Pengelolaan
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group bg-white rounded-2xl border border-gray-100 p-5 flex flex-col gap-4 hover:border-[#D83F3F]/30 hover:shadow-lg transition-all duration-200"
              >
                <div className="w-11 h-11 rounded-xl bg-[#D83F3F]/10 flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
                  <Icon className="w-5 h-5 text-[#D83F3F]" />
                </div>

                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center gap-1 text-xs font-semibold text-[#D83F3F] opacity-0 group-hover:opacity-100 transition-opacity">
                  Kelola
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Backup section */}
      <div>
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
          Utilitas
        </h2>
        <div className="bg-white rounded-2xl border border-gray-100 p-5 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
            <Database className="w-5 h-5 text-blue-600" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 mb-0.5">Backup Database</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Unduh dump SQL seluruh database sebagai file cadangan. Simpan di tempat aman.
            </p>
            {backupState === "error" && backupError && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                {backupError}
              </p>
            )}
            {backupState === "success" && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-green-600">
                <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                Backup berhasil diunduh.
              </p>
            )}
          </div>
          <button
            onClick={handleBackup}
            disabled={backupState === "loading"}
            className="
              shrink-0 inline-flex items-center gap-2 rounded-xl px-4 py-2.5
              text-sm font-semibold transition-all duration-150
              bg-blue-600 text-white hover:bg-blue-700 active:scale-95
              disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100
            "
          >
            {backupState === "loading" ? (
              <>
                <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 100 16v-4l-3 3 3 3v-4a8 8 0 01-8-8z" />
                </svg>
                Memproses...
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                Backup Sekarang
              </>
            )}
          </button>
        </div>
      </div>

    </div>
  );
}
