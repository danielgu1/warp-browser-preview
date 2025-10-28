import { createContext, useContext, useState, ReactNode } from 'react';

export type ServiceStatus = 'stopped' | 'starting' | 'healthy' | 'error';

export interface Service {
  name: string;
  port: number;
  status: ServiceStatus;
}

export interface NetworkEvent {
  id: string;
  timestamp: Date;
  method: string;
  url: string;
  status: number;
  duration: number;
  headers?: Record<string, string>;
  body?: string;
}

export interface ConsoleEvent {
  id: string;
  timestamp: Date;
  level: 'log' | 'warn' | 'error';
  message: string;
  stack?: string;
}

export interface TerminalLog {
  id: string;
  timestamp: Date;
  command?: string;
  output?: string;
  type: 'command' | 'output';
}

export interface AgentSuggestion {
  id: string;
  timestamp: Date;
  title: string;
  description: string;
  action: 'har' | 'github-issue';
  triggerEventId: string;
}

export interface AgentContextItem {
  id: string;
  type: 'console' | 'network' | 'terminal';
  timestamp: Date;
  data: ConsoleEvent | NetworkEvent | TerminalLog;
}

interface AppState {
  services: Service[];
  networkEvents: NetworkEvent[];
  consoleEvents: ConsoleEvent[];
  terminalLogs: TerminalLog[];
  agentSuggestions: AgentSuggestion[];
  agentContext: AgentContextItem[];
  showAgentPane: boolean;
  activeTab: 'terminal' | 'preview' | 'timeline';
  portConflict: boolean;
  showPreviewToast: boolean;
}

interface AppContextType extends AppState {
  setActiveTab: (tab: AppState['activeTab']) => void;
  addTerminalLog: (log: Omit<TerminalLog, 'id' | 'timestamp'>) => void;
  addNetworkEvent: (event: Omit<NetworkEvent, 'id' | 'timestamp'>) => void;
  addConsoleEvent: (event: Omit<ConsoleEvent, 'id' | 'timestamp'>) => void;
  addAgentSuggestion: (suggestion: Omit<AgentSuggestion, 'id' | 'timestamp'>) => void;
  addToAgentContext: (item: Omit<AgentContextItem, 'id'>) => void;
  removeFromAgentContext: (id: string) => void;
  clearAgentContext: () => void;
  toggleAgentPane: () => void;
  updateServiceStatus: (name: string, status: ServiceStatus) => void;
  startService: (name: string) => void;
  stopService: (name: string) => void;
  togglePortConflict: () => void;
  resolvePortConflict: () => void;
  dismissPreviewToast: () => void;
}

const AppContext = createContext<AppContextType | null>(null);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<AppState>({
    services: [
      { name: 'web', port: 3000, status: 'stopped' },
      { name: 'api', port: 4000, status: 'stopped' },
    ],
    networkEvents: [],
    consoleEvents: [],
    terminalLogs: [],
    agentSuggestions: [],
    agentContext: [],
    showAgentPane: false,
    activeTab: 'terminal',
    portConflict: false,
    showPreviewToast: false,
  });

  const setActiveTab = (tab: AppState['activeTab']) => {
    setState(s => ({ ...s, activeTab: tab }));
  };

  const addTerminalLog = (log: Omit<TerminalLog, 'id' | 'timestamp'>) => {
    setState(s => ({
      ...s,
      terminalLogs: [...s.terminalLogs, { ...log, id: crypto.randomUUID(), timestamp: new Date() }],
    }));
  };

  const addNetworkEvent = (event: Omit<NetworkEvent, 'id' | 'timestamp'>) => {
    const newEvent = { ...event, id: crypto.randomUUID(), timestamp: new Date() };
    setState(s => ({
      ...s,
      networkEvents: [...s.networkEvents, newEvent],
    }));

    // Trigger agent suggestion for slow requests or errors
    if (event.duration > 2000) {
      addAgentSuggestion({
        title: 'Investigate slow request',
        description: `${event.method} ${event.url} took ${event.duration}ms`,
        action: 'har',
        triggerEventId: newEvent.id,
      });
    } else if (event.status >= 500) {
      addAgentSuggestion({
        title: 'Create minimal repro',
        description: `${event.method} ${event.url} returned ${event.status}`,
        action: 'github-issue',
        triggerEventId: newEvent.id,
      });
    }
  };

  const addConsoleEvent = (event: Omit<ConsoleEvent, 'id' | 'timestamp'>) => {
    setState(s => ({
      ...s,
      consoleEvents: [...s.consoleEvents, { ...event, id: crypto.randomUUID(), timestamp: new Date() }],
    }));
  };

  const addAgentSuggestion = (suggestion: Omit<AgentSuggestion, 'id' | 'timestamp'>) => {
    setState(s => ({
      ...s,
      agentSuggestions: [...s.agentSuggestions, { ...suggestion, id: crypto.randomUUID(), timestamp: new Date() }],
    }));
  };

  const updateServiceStatus = (name: string, status: ServiceStatus) => {
    setState(s => ({
      ...s,
      services: s.services.map(svc => (svc.name === name ? { ...svc, status } : svc)),
    }));
  };

  const startService = (name: string) => {
    updateServiceStatus(name, 'starting');
    
    addTerminalLog({ type: 'output', output: `Starting ${name} service on port ${state.services.find(s => s.name === name)?.port}...` });
    
    setTimeout(() => {
      updateServiceStatus(name, 'healthy');
      addTerminalLog({ type: 'output', output: `✓ ${name} service is now healthy` });
      
      if (name === 'web') {
        setState(s => ({ ...s, showPreviewToast: true }));
      }
    }, 1500);
  };

  const stopService = (name: string) => {
    updateServiceStatus(name, 'stopped');
    addTerminalLog({ type: 'output', output: `Stopped ${name} service` });
  };

  const togglePortConflict = () => {
    setState(s => ({ ...s, portConflict: !s.portConflict }));
  };

  const resolvePortConflict = () => {
    setState(s => ({ ...s, portConflict: false }));
    addTerminalLog({ type: 'output', output: '✓ Port conflict resolved. Restarting web service...' });
    updateServiceStatus('web', 'starting');
    setTimeout(() => updateServiceStatus('web', 'healthy'), 1000);
  };

  const dismissPreviewToast = () => {
    setState(s => ({ ...s, showPreviewToast: false }));
  };

  const addToAgentContext = (item: Omit<AgentContextItem, 'id'>) => {
    setState(s => ({
      ...s,
      agentContext: [...s.agentContext, { ...item, id: crypto.randomUUID() }],
      showAgentPane: true,
    }));
  };

  const removeFromAgentContext = (id: string) => {
    setState(s => ({
      ...s,
      agentContext: s.agentContext.filter(item => item.id !== id),
    }));
  };

  const clearAgentContext = () => {
    setState(s => ({ ...s, agentContext: [] }));
  };

  const toggleAgentPane = () => {
    setState(s => ({ ...s, showAgentPane: !s.showAgentPane }));
  };

  return (
    <AppContext.Provider
      value={{
        ...state,
        setActiveTab,
        addTerminalLog,
        addNetworkEvent,
        addConsoleEvent,
        addAgentSuggestion,
        addToAgentContext,
        removeFromAgentContext,
        clearAgentContext,
        toggleAgentPane,
        updateServiceStatus,
        startService,
        stopService,
        togglePortConflict,
        resolvePortConflict,
        dismissPreviewToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
