import { useEffect, useState } from "react";

import { Client } from "@stomp/stompjs";

export default function LiveFaults() {

    const [faults, setFaults] = useState([]);

    useEffect(() => {

        const client = new Client({

            brokerURL: "ws://localhost:8080/ws",

            reconnectDelay: 5000,

            onConnect: () => {

                console.log(
                    "Connected to WebSocket"
                );

                client.subscribe(
                    "/topic/faults",
                    (message) => {

                        const fault =
                            JSON.parse(message.body);

                        setFaults((prev) => [
                            fault,
                            ...prev
                        ]);
                    }
                );
            },

            onStompError: (frame) => {

                console.error(
                    "STOMP Error",
                    frame
                );
            }
        });

        client.activate();

        return () => {
            client.deactivate();
        };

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
        <div className="bg-white p-6 rounded-2xl shadow-sm">

            <h2 className="text-2xl font-semibold mb-6">
                Live Fault Stream
            </h2>

            <div className="space-y-4">

                {
                    faults.map((f, i) => (

                        <div
                            key={i}
                            className="
                                border
                                rounded-xl
                                p-4
                                flex
                                justify-between
                                items-center
                            "
                        >

                            <div>

                                <h3 className="font-semibold">
                                    {f.title}
                                </h3>

                                <p className="text-gray-500 text-sm">
                                    {f.assetName}
                                </p>

                            </div>

                            <span className={`
                                px-3
                                py-1
                                rounded-full
                                text-sm
                                ${getColor(f.severity)}
                            `}>
                                {f.severity}
                            </span>

                        </div>
                    ))
                }

            </div>

        </div>
    );
}