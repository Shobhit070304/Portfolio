import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center px-6">
      <div className="max-w-md text-center space-y-3">
        <p className="font-mono text-xs text-muted-foreground">404</p>
        <h1 className="text-base font-medium">Page not found</h1>
        <p className="text-xs text-muted-foreground">
          The page you are looking for doesn&apos;t exist.
        </p>
        <Link
          to="/"
          className="inline-block pt-2 font-mono text-xs text-foreground underline underline-offset-4"
        >
          Return home →
        </Link>
      </div>
    </div>
  );
}
