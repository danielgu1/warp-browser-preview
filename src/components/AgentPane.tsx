import { useState } from 'react';
import { useApp } from '../store';
import type { ConsoleEvent, NetworkEvent, TerminalLog } from '../store';

export const AgentPane = () => {
  const { agentContext, removeFromAgentContext, clearAgentContext, showAgentPane, toggleAgentPane } = useApp();
  const [agentInput, setAgentInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (agentInput.trim()) {
      // Here you would send to agent API
      console.log('Agent query:', agentInput, 'Context:', agentContext);
      setAgentInput('');
    }
  };

  const getContextItemDisplay = (item: typeof agentContext[0]) => {
    const data = item.data as any;
    
    if (item.type === 'console') {
      const consoleData = data as ConsoleEvent;
      return {
        icon: consoleData.level === 'error' ? '❌' : consoleData.level === 'warn' ? '⚠️' : 'ℹ️',
        title: `Console ${consoleData.level}`,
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
      const termData = data as TerminalLog;
      return {
        icon: '💻',
        title: termData.type === 'command' ? 'Command' : 'Output',
        subtitle: termData.command || termData.output || '',
        color: 'gray',
      };
    }
  };

  if (!showAgentPane) {
    return (
      <button
        onClick={toggleAgentPane}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-br from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 rounded-full shadow-lg flex items-center justify-center text-2xl transition-all z-50 animate-pulse"
        title="Open Warp Agent"
      >
        🤖
      </button>
    );
  }

  return (
    <div className="w-96 border-l border-purple-700/30 bg-gradient-to-b from-gray-900 to-gray-950 flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-900/20 to-blue-900/20 border-b border-purple-700/30 px-4 py-3">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-sm">🤖</div>
            <div>
              <h3 className="text-sm font-semibold text-white">Warp Agent</h3>
              <p className="text-xs text-purple-300">AI Debugging Assistant</p>
            </div>
          </div>
          <button
            onClick={toggleAgentPane}
            className="text-gray-400 hover:text-purple-400 transition-colors"
          >
            ✕
          </button>
        </div>
        
        {agentContext.length > 0 && (
          <div className="flex items-center justify-between text-xs">
            <span className="text-purple-300">{agentContext.length} item{agentContext.length !== 1 ? 's' : ''} in context</span>
            <button
              onClick={clearAgentContext}
              className="text-gray-400 hover:text-red-400 transition-colors"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* Context Items */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {agentContext.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-6xl mb-4">🎯</div>
            <p className="text-gray-400 mb-2">No context yet</p>
            <p className="text-sm text-gray-500 px-4">
              Click on console logs, network requests, or terminal output to add them to your debugging context
            </p>
            <div className="mt-6 p-4 bg-purple-900/10 border border-purple-700/30 rounded-xl">
              <p className="text-xs text-purple-300">💡 The agent uses your selected context to provide better debugging assistance</p>
            </div>
          </div>
        ) : (
          <>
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
                  className={`border rounded-lg p-3 ${colorClasses[display.color as keyof typeof colorClasses]}`}
                >
                  <div className="flex items-start gap-2">
                    <span className="text-lg">{display.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-semibold text-white mb-1">{display.title}</div>
                      <div className="text-xs text-gray-300 truncate">{display.subtitle}</div>
                      <div className="text-xs text-gray-500 mt-1">{item.timestamp.toLocaleTimeString()}</div>
                    </div>
                    <button
                      onClick={() => removeFromAgentContext(item.id)}
                      className="text-gray-400 hover:text-red-400 transition-colors text-xs"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              );
            })}
          </>
        )}
      </div>

      {/* Agent Chat Input */}
      <div className="border-t border-purple-700/30 bg-gray-900/50">
        {agentContext.length > 0 && (
          <div className="px-4 py-2 border-b border-purple-700/30">
            <div className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 border border-purple-700/50 rounded-lg p-2">
              <div className="text-xs text-purple-300 font-semibold mb-1">⚡ AI Ready</div>
              <div className="text-xs text-gray-300">Ask me anything about your selected context</div>
            </div>
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="p-4">
          <div className="mb-3">
            <textarea
              value={agentInput}
              onChange={e => setAgentInput(e.target.value)}
              placeholder={agentContext.length > 0 ? "Ask about the context above..." : "Add context items first, then ask me anything..."}
              className="w-full bg-gray-950 text-white text-sm p-3 rounded-lg border border-purple-700/30 outline-none focus:border-purple-500 resize-none placeholder:text-gray-600"
              rows={3}
              disabled={agentContext.length === 0}
            />
          </div>
          
          <button
            type="submit"
            disabled={!agentInput.trim() || agentContext.length === 0}
            className="w-full px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:from-gray-700 disabled:to-gray-700 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg transition-all"
          >
            🤖 Ask Warp Agent
          </button>
        </form>
      </div>
    </div>
  );
};
