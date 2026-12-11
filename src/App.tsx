import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ActivitiesSection } from './components/ActivitiesSection';
import { MembersSection } from './components/MembersSection';
import { ContactFooter } from './components/ContactFooter';
import { JoinModal } from './components/JoinModal';

export function App() {
  const [joinOpen, setJoinOpen] = useState(false);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#03275C', color: '#FFFFFF' }}>
      <Navbar onOpenJoinModal={() => setJoinOpen(true)} />
      <main>
        <HeroSection />
        <AboutSection />
        <ActivitiesSection />
        <MembersSection onOpenJoinModal={() => setJoinOpen(true)} />
      </main>
      <ContactFooter onOpenJoinModal={() => setJoinOpen(true)} />
      <JoinModal open={joinOpen} onClose={() => setJoinOpen(false)} />
    </div>
  );
}

export default App;
