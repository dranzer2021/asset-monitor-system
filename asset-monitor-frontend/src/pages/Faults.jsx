import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import api from "../api/api";
import LiveFaults from "../components/LiveFaults";

export default function Faults() {

    const [faults, setFaults] = useState([]);

    const getFaults = async () => {
        const res = await api.get("/faults");
        setFaults(res.data);
    };

    useEffect(() => {
        getFaults();
    }, []);

    const getColor = (severity) => {

        if (severity === "CRITICAL") {
            return "bg-red-100 text-red-700";
        }

        if (severity === "WARNING") {
            return "bg-yellow-100 text-yellow-700";
        }

        return "bg-green-100 text-green-700";
    };

    return (
        <MainLayout>

            <div className="bg-white rounded-2xl shadow-sm p-6">

                <h2 className="text-2xl font-semibold mb-6">
                    Fault Management
                </h2>

                <table className="w-full">

                    <thead>

                        <tr className="border-b text-left">

                            <th className="py-3">Title</th>
                            <th>Asset</th>
                            <th>Severity</th>
                            <th>Status</th>

                        </tr>

                    </thead>

                    <tbody>

                        {
                            faults.map((f) => (
                                <tr
                                    key={f.id}
                                    className="border-b hover:bg-slate-50"
                                >
                                    <td className="py-4">
                                        {f.title}
                                    </td>

                                    <td>
                                        {f.asset?.name}
                                    </td>

                                    <td>

                                        <span className={`
                                            px-3
                                            py-1
                                            rounded-full
                                            text-sm
                                            ${getColor(f.severity)}
                                        `}>
                                            {f.severity}
                                        </span>

                                    </td>

                                    <td>
                                        {f.status}
                                    </td>

                                </tr>
                            ))
                        }

                    </tbody>

                </table>
                <div className="space-y-6">

                    <div className="bg-white rounded-2xl shadow-sm p-6">

                        {/* Fault Table */}

                    </div>

                    <LiveFaults />

                </div>

            </div>

        </MainLayout>
    );
}