import MainLayout from "../layouts/MainLayout";
import DashboardCards from "../components/DashboardCards";
import AssetTable from "../components/AssetTable";
import LiveFaults from "../components/LiveFaults";

export default function Assets() {

    return (
        <MainLayout>

            <div className="space-y-6">

                <DashboardCards />

                <AssetTable />

                <LiveFaults />

            </div>

        </MainLayout>
    );
}