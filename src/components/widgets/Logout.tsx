import { Icon } from "@/components/widgets";
import { useNavigate } from "react-router-dom";

export default function Logout() {
    const navigate = useNavigate();
    
    const handleLogout = () => {
        navigate('/');
    }

    return (
        <div className="rounded-full p-2" onClick={handleLogout}>
            <Icon src="/logout.svg" alt="Logout" />
        </div>
    );
}