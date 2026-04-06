import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Events from './pages/Events';
import Membership from './pages/Membership';
import Contact from './pages/Contact';
import Gallery from './pages/Gallery';
import Availability from './pages/Availability';
import Groups from './pages/Groups';
import Organizer from './pages/Organizer';
import InterestForm from './pages/InterestForm';
import Messaging from './pages/Messaging';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-gray-50">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/events" element={<Events />} />
            <Route path="/membership" element={<Membership />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/availability" element={<Availability />} />
            <Route path="/groups" element={<Groups />} />
            <Route path="/organizer" element={<Organizer />} />
            <Route path="/interest" element={<InterestForm />} />
            <Route path="/messaging" element={<Messaging />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
