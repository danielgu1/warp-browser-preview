import { useApp } from '../store';

export const Preview = () => {
  const { addNetworkEvent, addConsoleEvent } = useApp();

  const handleSimulateClick = () => {
    addNetworkEvent({
      method: 'GET',
      url: '/api/analytics/click',
      status: 200,
      duration: 45,
      headers: { 'Content-Type': 'application/json' },
      body: '{"recorded": true}',
    });
    addConsoleEvent({
      level: 'log',
      message: 'Button click recorded',
    });
  };

  const handleSlowRoute = () => {
    addNetworkEvent({
      method: 'GET',
      url: '/api/slow',
      status: 200,
      duration: 2200,
      headers: { 'Content-Type': 'application/json' },
      body: '{"data": "Slow response"}',
    });
  };

  const handleReactError = () => {
    addConsoleEvent({
      level: 'error',
      message: 'Uncaught Error: Cannot read property "map" of undefined',
      stack: 'Error: Cannot read property "map" of undefined\n  at ProductList (ProductList.tsx:24)\n  at renderComponent (react-dom.js:1842)',
    });
    addNetworkEvent({
      method: 'GET',
      url: '/api/products',
      status: 500,
      duration: 120,
      headers: { 'Content-Type': 'application/json' },
      body: '{"error": "Internal Server Error"}',
    });
  };

  return (
    <div className="h-full bg-white overflow-y-auto">
      <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6 pb-4 border-b border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>🔒</span>
              <span className="font-mono">localhost:3000</span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-12 shadow-sm border border-blue-100">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Mock Application Preview</h1>
          <p className="text-gray-600 mb-8">Use the buttons below to simulate user interactions and trigger network/console events.</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={handleSimulateClick}
              className="bg-white hover:bg-gray-50 text-gray-900 font-medium py-4 px-6 rounded-xl shadow-sm border border-gray-200 transition-all hover:shadow-md"
            >
              <div className="text-2xl mb-2">🖱️</div>
              <div className="font-semibold">Simulate Click</div>
              <div className="text-sm text-gray-500 mt-1">Fast request</div>
            </button>

            <button
              onClick={handleSlowRoute}
              className="bg-white hover:bg-gray-50 text-gray-900 font-medium py-4 px-6 rounded-xl shadow-sm border border-gray-200 transition-all hover:shadow-md"
            >
              <div className="text-2xl mb-2">🐌</div>
              <div className="font-semibold">Simulate Slow Route</div>
              <div className="text-sm text-gray-500 mt-1">2200ms response</div>
            </button>

            <button
              onClick={handleReactError}
              className="bg-white hover:bg-gray-50 text-gray-900 font-medium py-4 px-6 rounded-xl shadow-sm border border-gray-200 transition-all hover:shadow-md"
            >
              <div className="text-2xl mb-2">⚠️</div>
              <div className="font-semibold">Simulate React Error</div>
              <div className="text-sm text-gray-500 mt-1">500 + console error</div>
            </button>
          </div>
        </div>

        <div className="mt-8 bg-gray-50 rounded-xl p-6 border border-gray-200">
          <h2 className="font-semibold text-gray-900 mb-3">Demo Instructions</h2>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>• Click buttons to generate network and console events</li>
            <li>• Switch to Network/Console/Timeline tabs to see captured events</li>
            <li>• Slow requests will trigger Agent Suggestions in the Timeline</li>
            <li>• Error events will show debugging suggestions with mock artifacts</li>
          </ul>
        </div>
      </div>
      </div>
    </div>
  );
};
