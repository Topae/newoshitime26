import './landing-page.css';
import Hero from './components/Hero';
import Features from './components/Features';
import Gallery from './components/Gallery';
import Members from './components/Members';
import Footer from './components/Footer';

export default function LandingPage() {
    return (
        <div className="landing-page">
            <Hero />
            <Features />
            <Gallery />
            <Members />
            <Footer />
        </div>
    );
}
