import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-1200 flex min-h-[70vh] flex-col items-center justify-center pt-[100px] text-center">
      <p className="text-h5 mb-4 text-body">404</p>
      <h1 className="text-display mb-6">Page not found</h1>
      <p className="text-body-20 mb-10 max-w-md text-body">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <Link
        href="/"
        data-cursor-hover
        className="text-body-16 rounded-full bg-panel px-8 py-4 text-white transition hover:-translate-y-0.5 hover:bg-accent hover:shadow-lg"
      >
        Back to home
      </Link>
    </div>
  );
}
