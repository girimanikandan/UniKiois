import { KioskProvider, useKiosk } from './context/KioskContext';
import Header from './components/Header';
import ModeSelector from './components/ModeSelector';
import BlindMode from './components/modes/BlindMode';
import DeafMode from './components/modes/DeafMode';
import CognitiveMode from './components/modes/CognitiveMode';
import NormalMode from './components/modes/NormalMode';
import Payment from './components/Payment';
import OrderComplete from './components/OrderComplete';
import EmergencyHelp from './components/EmergencyHelp';
import Analytics from './components/Analytics';

function KioskApp() {
  const { mode, phase } = useKiosk();

  const renderMode = () => {
    if (phase === 'payment') return <Payment />;
    if (phase === 'complete') return <OrderComplete />;

    switch (mode) {
      case 'blind': return <BlindMode />;
      case 'deaf': return <DeafMode />;
      case 'cognitive': return <CognitiveMode />;
      case 'normal': return <NormalMode />;
      default: return <ModeSelector />;
    }
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mode-transition">
        {renderMode()}
      </main>
      {mode && <EmergencyHelp />}
      <Analytics />
    </div>
  );
}

export default function App() {
  return (
    <KioskProvider>
      <KioskApp />
    </KioskProvider>
  );
}
