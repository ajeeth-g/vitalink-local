
export default function Sidebar({ children }: { children: React.ReactNode }) {
    const closeSidebar = () => {
        document.getElementById("mobileSidebar")?.classList.add("hidden");
        document.getElementById("overlay")?.classList.add("hidden");
    };
    return (
        <>
            <div
                id="overlay"
                className="hidden fixed inset-0 "
                onClick={closeSidebar}
            ></div>
            <div className="hidden lg:block bg-[#edf8f9] w-64 h-full" id="mobileSidebar">
                <div className="flex items-center justify-center" onClick={closeSidebar}>
                    {children}
                </div>
            </div>
        </>
    );
}