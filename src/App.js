import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Movies from "./pages/movies";
import Create from "./pages/create";

function App() {
    return (
        <BrowserRouter>
            <Routes >
                <Route path="/" element={<Navigate to="/movies" />} />
                <Route path="/movies" element={<Movies />} />
                <Route path="/booking/create" element={<Create />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App;