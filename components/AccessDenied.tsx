import Link from "next/link";

export default function AccessDenied() {
  return (
    <div className="p-8 text-center">
      <h2 className="text-2xl font-semibold mb-2 text-red-600">
        Access Denied
      </h2>
      <p className="text-slate-600">
        You do not have permission to view this page.
      </p>
      <Link href="/login" className="text-white underline">
        Go to Login
      </Link>
    </div>
  );
}
