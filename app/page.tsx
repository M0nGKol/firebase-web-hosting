import Hero from './components/Hero/Hero';
import WhatIsFirebase from './components/WhatIsFirebase/WhatIsFirebase';
import ApplicationsAndUseCases from './components/ApplicationsAndUseCases/ApplicationsAndUseCases';
import History from './components/History/History';
import Advantages from './components/Advantages/Advantages';
import HostingSteps from './components/HostingSteps/HostingSteps';
import Footer from './components/Footer/Footer';

export default function Home() {
  return (
    <main>
      <Hero />
      <WhatIsFirebase />
      <ApplicationsAndUseCases />
      <History />
      <Advantages />
      <HostingSteps />
      <Footer />
    </main>
  );
}
