import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

export default function MainLayout({ children }) {

    return (
        <div className="flex bg-slate-100">

            <Sidebar />

            <div className="flex-1">

                <Topbar />

                <div className="p-6">
                    {children}
                </div>

            </div>

        </div>
    );
}