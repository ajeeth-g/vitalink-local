import { Link } from "react-router-dom";

export default function Logo() {
    return (
        <Link to="/">
            <img src="/Logo.svg" alt="Vitalink Logo" />
        </Link>
    );
}