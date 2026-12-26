import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";

export default function PageNotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <div className="mb-4 rounded-2xl bg-gray-100 p-5">
        <Home className="h-10 w-10 text-gray-500" />
      </div>

      <h1 className="text-6xl font-bold tracking-tight text-gray-900">404</h1>

      <h2 className="mt-3 text-xl font-semibold text-gray-800">
        Page Not Found
      </h2>

      <p className="mt-2 max-w-md text-sm text-gray-500">
        The dashboard page you&apos;re looking for doesn&apos;t exist or you may
        not have access to it.
      </p>

      <Link
        href="/dashboard"
        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-black px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
      >
        <ArrowLeft size={16} />
        Back to Dashboard
      </Link>
    </div>
  );
}
