export function Footer() {
  return (
    <footer className="mt-24 border-t border-white/5 py-10 text-center text-sm text-starlight/40">
      <p className="font-display tracking-[0.3em]">AFTERGLOW</p>
      <p className="mt-2">A living digital archive of memories.</p>
      <p className="mt-1">© {new Date().getFullYear()} — Kept with care.</p>
    </footer>
  )
}