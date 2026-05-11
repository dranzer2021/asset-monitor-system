export default function Topbar() {

    return (
        <div className="bg-white shadow-sm h-16 px-6 flex items-center justify-between">

            <h2 className="text-2xl font-semibold">
                Dashboard
            </h2>

            <div className="flex items-center gap-4">

                <div className="text-right">
                    <p className="font-semibold">
                        Akshay Kumar
                    </p>

                    <p className="text-sm text-gray-500">
                        Admin
                    </p>
                </div>

                <div className="w-10 h-10 rounded-full bg-blue-600"></div>

            </div>

        </div>
    );
}