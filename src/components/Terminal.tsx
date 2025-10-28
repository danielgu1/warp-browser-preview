import { useState } from 'react';
import { useApp } from '../store';
import type { ConsoleEvent, NetworkEvent, TerminalLog } from '../store';

export const Terminal = () => {
  const { terminalLogs, agentContext, removeFromAgentContext, clearAgentContext, addTerminalLog, addNetworkEvent, addConsoleEvent, startService } = useApp();
  const [input, setInput] = useState('');

  const handleCommand = (cmd: string) => {
    addTerminalLog({ type: 'command', command: cmd });

    if (cmd === 'npm run dev') {
      startService('web');
    } else if (cmd === 'status') {
      addTerminalLog({ 
        type: 'output', 
        output: 'Services:\n  web (port 3000): healthy\n  api (port 4000): stopped' 
      });
    } else if (cmd.includes('curl') && cmd.includes('/api/slow')) {
      addTerminalLog({ type: 'output', output: 'Sending request to /api/slow...' });
      setTimeout(() => {
        addNetworkEvent({
          method: 'GET',
          url: '/api/slow',
          status: 200,
          duration: 2200,
          headers: { 'Content-Type': 'application/json' },
          body: '{"message": "Slow response"}',
        });
        addTerminalLog({ type: 'output', output: '{"message": "Slow response"}' });
      }, 500);
    } else if (cmd.includes('curl') && cmd.includes('/api/fail')) {
      addTerminalLog({ type: 'output', output: 'Sending request to /api/fail...' });
      setTimeout(() => {
        addNetworkEvent({
          method: 'POST',
          url: '/api/login',
          status: 500,
          duration: 150,
          headers: { 'Content-Type': 'application/json' },
          body: '{"error": "Internal Server Error"}',
        });
        addConsoleEvent({
          level: 'error',
          message: 'Unhandled error in login handler',
          stack: 'Error: Database connection failed\n  at loginHandler (server.ts:42)\n  at handle (router.ts:18)',
        });
        addTerminalLog({ type: 'output', output: 'curl: (22) The requested URL returned error: 500' });
      }, 500);
    } else {
      addTerminalLog({ type: 'output', output: `Command not found: ${cmd}` });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      handleCommand(input.trim());
      setInput('');
    }
  };

  const getContextItemDisplay = (item: typeof agentContext[0]) => {
    const data = item.data as any;
    
    if (item.type === 'console') {
      const consoleData = data as ConsoleEvent;
      return {
        icon: consoleData.level === 'error' ? '❌' : consoleData.level === 'warn' ? '⚠️' : 'ℹ️',
        title: `Console.${consoleData.level}`,
        subtitle: consoleData.message,
        color: consoleData.level === 'error' ? 'red' : consoleData.level === 'warn' ? 'yellow' : 'blue',
      };
    } else if (item.type === 'network') {
      const netData = data as NetworkEvent;
      return {
        icon: '🌐',
        title: `${netData.method} ${netData.url}`,
        subtitle: `Status: ${netData.status} • ${netData.duration}ms`,
        color: netData.status >= 500 ? 'red' : netData.status >= 400 ? 'yellow' : 'green',
      };
    } else {
      return {
        icon: '💻',
        title: 'Terminal',
        subtitle: '',
        color: 'gray' as const,
      };
    }
  };

  return (
    <div className="h-full flex flex-col bg-gray-950">
      {/* Warp-style header */}
      <div className="bg-gradient-to-r from-purple-900/20 to-blue-900/20 border-b border-purple-700/30 px-4 py-2 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-xs">🤖</div>
            <div>
              <h2 className="text-sm font-semibold text-white">Warp Agent Terminal</h2>
            </div>
          </div>
          {agentContext.length > 0 && (
            <div className="flex items-center gap-3">
              <span className="text-xs text-purple-300">{agentContext.length} context item{agentContext.length !== 1 ? 's' : ''}</span>
              <button
                onClick={clearAgentContext}
                className="text-xs text-gray-400 hover:text-red-400 transition-colors"
              >
                Clear all
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto min-h-0">
        {/* Agent Context Section */}
        {agentContext.length > 0 && (
          <div className="p-3 border-b border-gray-800">
            <div className="flex flex-wrap gap-2">
              {agentContext.map(item => {
                const display = getContextItemDisplay(item);
                const colorClasses = {
                  red: 'bg-red-900/20 border-red-700/50',
                  yellow: 'bg-yellow-900/20 border-yellow-700/50',
                  blue: 'bg-blue-900/20 border-blue-700/50',
                  green: 'bg-green-900/20 border-green-700/50',
                  gray: 'bg-gray-800/50 border-gray-700/50',
                };

                return (
                  <div
                    key={item.id}
                    className={`border rounded-lg px-3 py-2 ${colorClasses[display.color as keyof typeof colorClasses]} group hover:border-purple-500 transition-all`}
                  >
                    <div className="flex items-start gap-2">
                      <span className="text-sm">{display.icon}</span>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold text-white truncate">{display.title}</div>
                        <div className="text-xs text-gray-400 truncate max-w-xs">{display.subtitle}</div>
                      </div>
                      <button
                        onClick={() => removeFromAgentContext(item.id)}
                        className="text-gray-400 hover:text-red-400 transition-colors text-xs opacity-0 group-hover:opacity-100"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Terminal Logs Section */}
        <div className="p-4 font-mono text-sm space-y-2">
          {terminalLogs.map(log => (
            <div key={log.id} className="flex gap-3">
              <span className="text-gray-500 text-xs shrink-0 mt-0.5">
                {log.timestamp.toLocaleTimeString()}
              </span>
              <div className="flex-1">
                {log.type === 'command' ? (
                  <div className="text-green-400">$ {log.command}</div>
                ) : (
                  <div className="text-gray-300 whitespace-pre-wrap">{log.output}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="border-t border-purple-700/30 bg-gray-900/50 p-3">
        <div className="flex gap-2 items-center font-mono">
          <span className="text-purple-400 text-sm">🤖</span>
          <span className="text-green-400 text-sm">$</span>
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder={agentContext.length > 0 ? "Ask Warp Agent about context or enter command..." : "Enter command (try: npm run dev, status, curl /api/slow)"}
            className="flex-1 bg-transparent text-white text-sm outline-none placeholder:text-gray-600"
          />
        </div>
      </form>
    </div>
  );
};
