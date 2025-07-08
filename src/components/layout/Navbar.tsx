export default function Navbar() {

    const toggleSidebar = () => {
        const sidebar = document.getElementById("mobileSidebar");
        const overlay = document.getElementById("overlay");

        sidebar?.classList.remove("hidden");
        overlay?.classList.remove("hidden");
    };

    return (
        <div className="bg-[#edf8f9] h-16">
            <div className="lg:hidden md:block flex justify-center" onClick={toggleSidebar}>
                <svg
                    className="w-6 h-6 text-blue-800"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M4 6h16M4 12h16M4 18h16"
                    />
                </svg>
            </div>
        </div>
    );
}