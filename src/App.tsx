import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './landing-page/LandingPage';
import MembersPage from './members-page/MembersPage';
import LivePage from './live-page/LivePage';
import TheaterPage from './theater-page/TheaterPage';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/members" element={<MembersPage />} />
                <Route path="/live" element={<LivePage />} />
                <Route path="/theater" element={<TheaterPage />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
