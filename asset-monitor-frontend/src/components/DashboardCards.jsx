export default function DashboardCards() {

    const cards = [
        {
            title: "Total Assets",
            value: 128
        },
        {
            title: "Healthy Assets",
            value: 112
        },
        {
            title: "Critical Faults",
            value: 7
        },
        {
            title: "Warnings",
            value: 9
        }
    ];

    return (
        <div className="grid grid-cols-4 gap-5">

            {
                cards.map((c, i) => (
                    <div
                        key={i}
                        className="bg-white p-6 rounded-2xl shadow-sm"
                    >
                        <p className="text-gray-500 mb-2">
                            {c.title}
                        </p>

                        <h2 className="text-3xl font-bold">
                            {c.value}
                        </h2>
                    </div>
                ))
            }

        </div>
    );
}