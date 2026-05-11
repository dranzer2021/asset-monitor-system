import {
    LayoutDashboard,
    Server,
    AlertTriangle,
    Settings
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Sidebar() {

    const menus = [
        {
            name: "Dashboard",
            icon: <LayoutDashboard size={20} />
        },
        {
            name: "Assets",
            icon: <Server size={20} />
        },
        {
            name: "Faults",
            icon: <AlertTriangle size={20} />
        },
        {
            name: "Settings",
            icon: <Settings size={20} />
        }
    ];

    return (
        <div className="w-64 bg-slate-900 text-white h-screen p-5">

            <h1 className="text-2xl font-bold mb-10">
                Asset Monitor
            </h1>

            <div className="space-y-3">

                {
                    menus.map((m, i) => (
                        <Link
                            to={m.name === "Faults" ? "/faults" : "/"}
                            key={i}
                        >
                            <div
                                className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 cursor-pointer"
                            >
                                {m.icon}
                                <span>{m.name}</span>
                            </div>
                        </Link>
                    ))
                }

            </div>

        </div>
    );
}