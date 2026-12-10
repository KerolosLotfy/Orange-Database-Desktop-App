import { Link } from "react-router";
export default function NotFoundPage() {
    return (
        <main className="p-8">
            <h1 className="text-2xl font-semibold">Page not found</h1>
            <Link className="mt-4 inline-block underline" to="/dashboard">Back to start</Link>
        </main>
    )
}
