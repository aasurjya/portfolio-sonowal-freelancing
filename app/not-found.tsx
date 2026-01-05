import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-bg-primary flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-6xl md:text-9xl font-serif text-accent-ivory mb-6 font-light">
        404
      </h1>
      <div className="w-px h-16 bg-text-secondary/30 mb-8"></div>
      <p className="text-text-secondary font-mono tracking-widest text-sm uppercase mb-12">
        Page Not Found
      </p>
      <Link
        href="/"
        className="group relative text-sm font-mono tracking-[0.2em] text-text-primary uppercase hover:text-accent-ivory transition-colors py-2"
      >
        Return Home
        <span className="absolute bottom-0 left-1/2 w-0 h-px bg-accent-highlight -translate-x-1/2 group-hover:w-full transition-all duration-500 ease-out" />
      </Link>
    </div>
  );
}
