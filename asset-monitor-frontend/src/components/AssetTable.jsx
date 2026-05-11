import { useEffect, useState } from "react";
import api from "../api/api";

export default function AssetTable() {

    const [assets, setAssets] = useState([]);

    const getAssets = async () => {
        const res = await api.get("/assets");
        setAssets(res.data);
    };

    useEffect(() => {
        getAssets();
    }, []);

    return (
        <div className="bg-white rounded-2xl shadow-sm p-6">

            <div className="flex justify-between items-center mb-6">

                <h2 className="text-2xl font-semibold">
                    Assets
                </h2>

                <button className="bg-blue-600 text-white px-5 py-2 rounded-lg">
                    Add Asset
                </button>

            </div>

            <table className="w-full">

                <thead>

                    <tr className="text-left border-b">

                        <th className="py-3">Name</th>
                        <th>Type</th>
                        <th>Station</th>
                        <th>Status</th>

                    </tr>

                </thead>

                <tbody>

                    {
                        assets.map((a) => (
                            <tr
                                key={a.id}
                                className="border-b hover:bg-slate-50"
                            >
                                <td className="py-4">
                                    {a.name}
                                </td>

                                <td>
                                    {a.type}
                                </td>

                                <td>
                                    {a.station}
                                </td>

                                <td>

                                    <span className="
                                        bg-green-100
                                        text-green-700
                                        px-3
                                        py-1
                                        rounded-full
                                        text-sm
                                    ">
                                        {a.status}
                                    </span>

                                </td>

                            </tr>
                        ))
                    }

                </tbody>

            </table>

        </div>
    );
}