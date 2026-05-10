import React from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import Footer from './components/Footer';

const Problem = React.lazy(() => import('./components/Problem'));
const HowItWorks = React.lazy(() => import('./components/HowItWorks'));
const Features = React.lazy(() => import('./components/Features'));
const Modules = React.lazy(() => import('./components/Modules'));
const TechStack = React.lazy(() => import('./components/TechStack'));
const Deployment = React.lazy(() => import('./components/Deployment'));
const Testimonials = React.lazy(() => import('./components/Testimonials'));
const Pricing = React.lazy(() => import('./components/Pricing'));
const FAQ = React.lazy(() => import('./components/FAQ'));
const CTA = React.lazy(() => import('./components/CTA'));

function App() {
  return (
    <div className="app">
      <a className="skipLink" href="#main">
        Skip to content
      </a>
      <Nav />
      <Hero />
      <TrustBar />
      <main id="main">
        <React.Suspense fallback={null}>
          <Problem />
          <HowItWorks />
          <Features />
          <Modules />
          <TechStack />
          <Deployment />
          <Testimonials />
          <Pricing />
          <FAQ />
          <CTA />
        </React.Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default App;