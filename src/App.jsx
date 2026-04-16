import React, { useState } from 'react';
import Navbar from './components/Navbar';
import WorkflowText from './components/WorkflowText';
import WorkflowImage from './components/WorkflowImage';
import { Type, Image as ImageIcon } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('text'); // 'text' | 'image'

  return (
    <div className="min-h-screen bg-transparent relative overflow-hidden font-sans">
      <Navbar />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
        
        {/* Tab Navigation */}
        <div className="flex justify-center mb-12 animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="inline-flex bg-white/5 backdrop-blur-xl p-1 rounded-2xl border border-white/10 shadow-2xl relative">
            
            {/* Active Highlight Background Pill */}
            <div 
              className={`absolute top-1 bottom-1 w-1/2 bg-white rounded-xl shadow-lg transition-transform duration-300 ease-out`}
              style={{ transform: activeTab === 'text' ? 'translateX(0%)' : 'translateX(100%)' }}
            />

            {/* Tabs */}
            <button
              onClick={() => setActiveTab('text')}
              className={`relative z-10 flex flex-col md:flex-row items-center gap-2 px-8 py-3 rounded-xl font-bold transition-colors duration-300 ${activeTab === 'text' ? 'text-black' : 'text-gray-400 hover:text-white'}`}
            >
              <Type size={18} />
              <span>Creative Studio</span>
            </button>
            <button
              onClick={() => setActiveTab('image')}
              className={`relative z-10 flex flex-col md:flex-row items-center gap-2 px-8 py-3 rounded-xl font-bold transition-colors duration-300 ${activeTab === 'image' ? 'text-black' : 'text-gray-400 hover:text-white'}`}
            >
              <ImageIcon size={18} />
              <span>Style Lab</span>
            </button>
          </div>
        </div>

        {/* Dynamic Workflow Rendering */}
        <div className="w-full relative min-h-[60vh]">
          {activeTab === 'text' ? <WorkflowText /> : <WorkflowImage />}
        </div>
      </main>

      {/* Decorative Blobs */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/20 rounded-full blur-[120px] pointer-events-none -z-10 mix-blend-screen" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-pear-green/10 rounded-full blur-[120px] pointer-events-none -z-10 mix-blend-screen" />
    </div>
  );
}

export default App;
