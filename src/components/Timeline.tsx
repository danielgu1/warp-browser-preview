import { useState } from 'react';
import { useApp } from '../store';

export const Timeline = () => {
  const { terminalLogs, networkEvents, consoleEvents, agentSuggestions } = useApp();
  const [showModal, setShowModal] = useState<'har' | 'github-issue' | null>(null);
  const [selectedSuggestion, setSelectedSuggestion] = useState<any>(null);

  // Combine all events into a single timeline
  const allEvents = [
    ...terminalLogs.map(e => ({ ...e, eventType: 'terminal' as const })),
    ...networkEvents.map(e => ({ ...e, eventType: 'network' as const })),
    ...consoleEvents.map(e => ({ ...e, eventType: 'console' as const })),
    ...agentSuggestions.map(e => ({ ...e, eventType: 'suggestion' as const })),
  ].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

  const getEventIcon = (type: string) => {
    const icons: Record<string, string> = {
      terminal: '💻',
      network: '🌐',
      console: '📝',
      suggestion: '🤖',
    };
    return icons[type] || '•';
  };

  const openModal = (suggestion: any) => {
    setSelectedSuggestion(suggestion);
    setShowModal(suggestion.action);
  };

  return (
    <>
      <div className="flex-1 bg-gray-950 overflow-y-auto">
        <div className="border-b border-gray-800 p-4 sticky top-0 bg-gray-950 z-10">
          <h2 className="text-lg font-semibold text-white">Timeline</h2>
          <p className="text-sm text-gray-400 mt-1">{allEvents.length} events across all sources</p>
        </div>

        <div className="p-4 space-y-3">
          {allEvents.map(event => {
            if (event.eventType === 'suggestion') {
              return (
                <div key={event.id} className="bg-gradient-to-r from-purple-900/20 to-blue-900/20 border border-purple-700/50 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{getEventIcon('suggestion')}</span>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-purple-300">Agent Suggestion</span>
                        <span className="text-xs text-gray-500">{event.timestamp.toLocaleTimeString()}</span>
                      </div>
                      <p className="text-sm text-white font-medium mb-1">{event.title}</p>
                      <p className="text-xs text-gray-400 mb-3">{event.description}</p>
                      <button
                        onClick={() => openModal(event)}
                        className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium rounded-lg transition-colors"
                      >
                        {event.action === 'har' ? '📊 Generate HAR + curl' : '🐛 Draft GitHub Issue'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            }

            if (event.eventType === 'terminal') {
              return (
                <div key={event.id} className="bg-gray-900 rounded-xl p-3 border border-gray-800">
                  <div className="flex items-start gap-3">
                    <span className="text-xs text-gray-500 w-20">{event.timestamp.toLocaleTimeString()}</span>
                    <span>{getEventIcon('terminal')}</span>
                    <div className="flex-1 font-mono text-sm">
                      {event.type === 'command' ? (
                        <span className="text-green-400">$ {event.command}</span>
                      ) : (
                        <span className="text-gray-300">{event.output}</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            }

            if (event.eventType === 'network') {
              return (
                <div key={event.id} className="bg-gray-900 rounded-xl p-3 border border-gray-800">
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-gray-500 w-20">{event.timestamp.toLocaleTimeString()}</span>
                    <span>{getEventIcon('network')}</span>
                    <span className="text-xs font-semibold text-blue-400">{event.method}</span>
                    <span className="text-sm text-white font-mono flex-1">{event.url}</span>
                    <span className={`text-xs font-medium ${event.status >= 500 ? 'text-red-400' : event.status >= 400 ? 'text-yellow-400' : 'text-green-400'}`}>
                      {event.status}
                    </span>
                    <span className="text-xs text-gray-400">{event.duration}ms</span>
                  </div>
                </div>
              );
            }

            if (event.eventType === 'console') {
              return (
                <div key={event.id} className="bg-gray-900 rounded-xl p-3 border border-gray-800">
                  <div className="flex items-start gap-3">
                    <span className="text-xs text-gray-500 w-20">{event.timestamp.toLocaleTimeString()}</span>
                    <span>{getEventIcon('console')}</span>
                    <span className={`text-xs font-semibold ${event.level === 'error' ? 'text-red-400' : event.level === 'warn' ? 'text-yellow-400' : 'text-blue-400'}`}>
                      {event.level.toUpperCase()}
                    </span>
                    <span className="text-sm text-white font-mono flex-1">{event.message}</span>
                  </div>
                </div>
              );
            }

            return null;
          })}

          {allEvents.length === 0 && (
            <div className="p-8 text-center text-gray-500">
              No events yet. Start by running commands in the Terminal tab.
            </div>
          )}
        </div>
      </div>

      {/* HAR Modal */}
      {showModal === 'har' && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowModal(null)}>
          <div className="bg-gray-900 rounded-2xl p-6 max-w-2xl w-full mx-4 border border-gray-700" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-white">Generate HAR + curl Command</h3>
              <button onClick={() => setShowModal(null)} className="text-gray-400 hover:text-white text-xl">✕</button>
            </div>
            
            <p className="text-sm text-gray-400 mb-4">Export network request as HAR file or curl command for reproduction.</p>
            
            <div className="bg-gray-950 rounded-lg p-4 mb-4 font-mono text-xs overflow-x-auto">
              <div className="text-green-400 mb-2"># curl command</div>
              <div className="text-gray-300">
                curl -X GET "http://localhost:3000/api/slow" \<br />
                &nbsp;&nbsp;-H "Content-Type: application/json" \<br />
                &nbsp;&nbsp;-H "User-Agent: Mozilla/5.0"
              </div>
            </div>

            <div className="bg-gray-950 rounded-lg p-4 mb-4 font-mono text-xs overflow-x-auto max-h-48 overflow-y-auto">
              <div className="text-green-400 mb-2"># HAR excerpt</div>
              <pre className="text-gray-300">{`{
  "log": {
    "version": "1.2",
    "entries": [{
      "request": {
        "method": "GET",
        "url": "http://localhost:3000/api/slow",
        "headers": [
          { "name": "Content-Type", "value": "application/json" }
        ]
      },
      "response": {
        "status": 200,
        "statusText": "OK",
        "content": { "text": "{\\"message\\": \\"Slow response\\"}" }
      },
      "time": 2200
    }]
  }
}`}</pre>
            </div>

            <div className="flex gap-3">
              <button className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors">
                📋 Copy curl
              </button>
              <button className="flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg transition-colors">
                💾 Download HAR
              </button>
            </div>
          </div>
        </div>
      )}

      {/* GitHub Issue Modal */}
      {showModal === 'github-issue' && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowModal(null)}>
          <div className="bg-gray-900 rounded-2xl p-6 max-w-2xl w-full mx-4 border border-gray-700" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-white">Draft GitHub Issue</h3>
              <button onClick={() => setShowModal(null)} className="text-gray-400 hover:text-white text-xl">✕</button>
            </div>
            
            <p className="text-sm text-gray-400 mb-4">Pre-filled issue with error details and reproduction steps.</p>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Title</label>
                <input
                  type="text"
                  defaultValue="[Bug] POST /api/login returns 500 error"
                  className="w-full bg-gray-950 text-white px-4 py-2 rounded-lg border border-gray-700 focus:border-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Description</label>
                <textarea
                  rows={12}
                  defaultValue={`## Description
The login endpoint is returning a 500 error when attempting to authenticate.

## Error Details
- **Endpoint**: POST /api/login
- **Status Code**: 500
- **Response Time**: 150ms
- **Error Message**: Unhandled error in login handler

## Stack Trace
\`\`\`
Error: Database connection failed
  at loginHandler (server.ts:42)
  at handle (router.ts:18)
\`\`\`

## Steps to Reproduce
1. Run \`curl -X POST http://localhost:3000/api/login\`
2. Observe 500 error response

## Expected Behavior
Should return 200 with auth token or 401 with error message.`}
                  className="w-full bg-gray-950 text-white px-4 py-2 rounded-lg border border-gray-700 focus:border-blue-500 outline-none font-mono text-sm"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-4">
              <button className="flex-1 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white font-medium rounded-lg transition-colors">
                📋 Copy to Clipboard
              </button>
              <button className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors">
                🐙 Open in GitHub
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
