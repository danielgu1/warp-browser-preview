import { useApp } from './store';
import { Sidebar } from './components/Sidebar';
import { Terminal } from './components/Terminal';
import { Preview } from './components/Preview';
import { Network } from './components/Network';
import { Console } from './components/Console';
import { Timeline } from './components/Timeline';
import { Toast } from './components/Toast';
import { AgentPane } from './components/AgentPane';

function App() {
  const { activeTab, setActiveTab } = useApp();

  const tabs = [
    { id: 'terminal' as const, label: 'Terminal', icon: '💻' },
    { id: 'preview' as const, label: 'Debug View', icon: '🔍' },
    { id: 'timeline' as const, label: 'Timeline', icon: '⏱️' },
  ];

  return (
    <div className="h-screen flex flex-col bg-gray-950">
      {/* Header */}
      <div className="bg-gray-900 border-b border-gray-800 px-6 py-3">
        <h1 className="text-xl font-bold text-white">Warp Browser Preview Demo</h1>
        <p className="text-xs text-gray-400 mt-0.5">Interactive development environment prototype</p>
      </div>

      {/* Tabs */}
      <div className="bg-gray-900 border-b border-gray-800 flex items-center px-4">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-3 text-sm font-medium transition-colors border-b-2 ${
              activeTab === tab.id
                ? 'text-blue-400 border-blue-400'
                : 'text-gray-400 border-transparent hover:text-gray-200'
            }`}
          >
            <span className="mr-2">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        <Sidebar />
        
        <div className="flex-1 flex overflow-hidden">
          {activeTab === 'terminal' && <Terminal />}
          {activeTab === 'preview' && (
            <div className="flex-1 flex flex-col overflow-hidden">
              {/* Top section: Multi-pane debug view - 60% height */}
              <div className="h-[60%] min-h-0 grid grid-cols-2 grid-rows-2 border-b border-gray-800">
                {/* Browser Preview - spans 2 rows on left */}
                <div className="row-span-2 border-r border-gray-800 overflow-hidden">
                  <Preview />
                </div>
                
                {/* Console - top right */}
                <div className="border-b border-gray-800 overflow-hidden">
                  <Console />
                </div>
                
                {/* Network - bottom right */}
                <div className="overflow-hidden">
                  <Network />
                </div>
              </div>
              
              {/* Bottom section: Terminal with Agent context - 40% height */}
              <div className="h-[40%] min-h-0 border-t border-gray-800">
                <Terminal />
              </div>
            </div>
          )}
          {activeTab === 'timeline' && <Timeline />}
        </div>

        {/* Floating Agent Pane toggle (only when not in Debug View) */}
        {activeTab !== 'preview' && <AgentPane />}
      </div>

      <Toast />
    </div>
  );
}

export default App;
