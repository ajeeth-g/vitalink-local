import { Link } from "react-router-dom";

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center h-screen gap-2">
            <h2>404</h2>
            <p className="text-gray-500">Oops! The page you are looking for does not exist.</p>
            <p className="text-gray-500">Go back to the <Link to="/" className="text-blue-500">Home</Link></p>
        </div>
    );
}