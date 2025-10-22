import { useState } from 'react';
import { LineraClient } from './services/lineraClient';
import { LineraConfig } from './components/LineraConfig';
import { Greeter } from './components/Greeter';

function App() {
  const [lineraClient, setLineraClient] = useState<LineraClient | null>(null);

  const handleConfigChange = (client: LineraClient) => {
    setLineraClient(client);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white py-8 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2 animate-fade-in">
            Linera Greeter Client
          </h1>
          <p className="text-lg md:text-xl opacity-90 animate-slide-up">
            Interact with your Linera greeter contract
          </p>
        </div>
      </header>
      
      <main className="flex-1 py-8 px-4">
        <div className="max-w-4xl mx-auto space-y-8">
          <LineraConfig onConfigChange={handleConfigChange} />
          
          {lineraClient && (
            <Greeter lineraClient={lineraClient} />
          )}
        </div>
      </main>
      
      <footer className="bg-gray-900 text-white py-6 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm opacity-80">
            Built with React + Vite + Tailwind CSS + Linera
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
