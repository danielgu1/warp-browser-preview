import { useApp } from '../store';
import type { ServiceStatus } from '../store';

const StatusDot = ({ status }: { status: ServiceStatus }) => {
  const colors = {
    stopped: 'bg-gray-400',
    starting: 'bg-yellow-400 animate-pulse',
    healthy: 'bg-green-400',
    error: 'bg-red-400',
  };

  return <div className={`w-2 h-2 rounded-full ${colors[status]}`} />;
};

export const Sidebar = () => {
  const { services, startService, stopService, portConflict, togglePortConflict, resolvePortConflict } = useApp();

  return (
    <div className="w-64 bg-gray-900 border-r border-gray-700 p-4 flex flex-col gap-4">
      <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wide">Services & Ports</h2>
      
      <div className="flex flex-col gap-3">
        {services.map(service => (
          <div key={service.name} className="bg-gray-800 rounded-xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <StatusDot status={service.status} />
                <span className="font-medium text-white">{service.name}</span>
              </div>
              <span className="text-xs text-gray-400">:{service.port}</span>
            </div>
            
            <div className="flex gap-2 mt-3">
              {service.status === 'stopped' ? (
                <button
                  onClick={() => startService(service.name)}
                  className="flex-1 px-3 py-1.5 text-xs bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
                >
                  Start
                </button>
              ) : (
                <button
                  onClick={() => stopService(service.name)}
                  className="flex-1 px-3 py-1.5 text-xs bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
                >
                  Stop
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-700">
        <h3 className="text-xs font-semibold text-gray-400 mb-3">Debug Tools</h3>
        
        {!portConflict ? (
          <button
            onClick={togglePortConflict}
            className="w-full px-3 py-2 text-xs bg-gray-700 hover:bg-gray-600 text-gray-300 rounded-lg transition-colors"
          >
            Simulate Port Conflict
          </button>
        ) : (
          <div className="bg-red-900/20 border border-red-700 rounded-lg p-3">
            <p className="text-xs text-red-400 mb-2">⚠️ Port 3000 conflict detected</p>
            <button
              onClick={resolvePortConflict}
              className="w-full px-3 py-1.5 text-xs bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
            >
              Fix Conflict
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
