import { BrowserRouter, Routes, Route } from "react-router-dom";

import Assets from "./pages/Assets";
import Faults from "./pages/Faults";

export default function App() {

    return (
        <BrowserRouter>

            <Routes>

                <Route path="/" element={<Assets />} />

                <Route path="/faults" element={<Faults />} />

            </Routes>

        </BrowserRouter>
    );
}