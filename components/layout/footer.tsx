export function Footer() {
  return (
    <footer className="border-t border-(--border-subtle) bg-(--bg-soft)/90">
      <div className="container-grid">
        <div className="flex flex-col items-start justify-between gap-4 py-6 text-xs text-(--fg-subtle) md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} Oluwakemi Ojegbile. Crafted with React,
            TypeScript & Next.js.
          </p>
          <p className="flex flex-wrap items-center gap-4">
            <span className="text-(--fg-subtle)">
              Open to senior & lead frontend roles · Remote worldwide · All product types.
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}

