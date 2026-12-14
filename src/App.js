import './App.css';
import { Routes, Route } from 'react-router-dom';
import { Blog } from './components';
import TravelPage from './components/travel/TravelPage';
import PortfolioPage from './components/portfolio/PortfolioPage';
import VideosPage from './components/videos/VideosPage';
import VideoPage from './components/videos/VideoPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Blog />} />
      <Route path="/travel" element={<TravelPage />} />
      <Route path="/portfolio" element={<PortfolioPage />} />
      <Route path="/videos" element={<VideosPage />} />
      <Route path="/videos/:slug" element={<VideoPage />} />
    </Routes>
  );
}

export default App;
