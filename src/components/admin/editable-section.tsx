import type { ReactNode } from "react";

interface EditableSectionProps {
  number: number;
  label: string;
  description: string;
  anchorId: string;
  children: ReactNode;
}

/**
 * Wrapper section pada halaman /admin/landing-page.
 * Urutan section mengikuti tampilan halaman publik (/).
 * `anchorId` dipakai navigasi lompat (sticky nav) di halaman landing-page.
 */
export function EditableSection({
  number,
  label,
  description,
  anchorId,
  children,
}: EditableSectionProps) {
  return (
    <section id={anchorId} className="scroll-mt-32">
      <div className="flex items-start gap-3 mb-4">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#D83F3F]/10 text-sm font-bold text-[#D83F3F]">
          {number}
        </span>
        <div className="min-w-0">
          <h2 className="text-lg font-bold tracking-tight text-gray-900">{label}</h2>
          <p className="text-sm text-gray-500">{description}</p>
        </div>
      </div>
      {children}
    </section>
  );
}
