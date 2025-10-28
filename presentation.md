# Warp Preview + Services Mock
## Interactive Development Environment Demo

---

## What is it?

A self-contained desktop/web demo that simulates:
- **Terminal** with canned commands
- **In-Warp browser preview** tab with console, network, and error tracking
- **Services & Ports sidebar** for managing local development services
- **AI Agent suggestions** triggered by development signals

**Purpose:** Visual, interactive prototype for interviews and demos

---

## Pain Points / Problems

### 1. Context Switching Hell
Developers constantly switch between terminal, browser DevTools, service logs, and code editor

### 2. Invisible Service States
No clear visibility into which services are running, on what ports, or their health status

### 3. Debugging Across Multiple Tools
Console errors, network failures, and terminal logs are scattered across different applications

### 4. Reactive Problem Solving
Developers manually hunt for issues instead of being proactively alerted with solutions

### 5. Port Conflicts & Service Management
Common issues like port conflicts require manual terminal commands to diagnose and resolve

---

## Why These Pain Points Are Critical

### Context Switching Hell
**Example:** Frontend developer notices a 500 error in browser DevTools
- Switch to terminal to check API logs
- Switch to Postman to test the endpoint
- Switch to service monitor to see if API is running
- Switch back to browser to retry
- **Result:** 5+ minutes lost, mental context destroyed, flow state broken

### Invisible Service States
**Example:** `npm run dev` appears stuck
- Is it starting? Already running? Failed silently?
- Check multiple terminals to find the right process
- `ps aux | grep node` to find PIDs
- **Result:** Wasted time investigating what should be visible at a glance

---

## Why These Pain Points Are Critical (cont.)

### Debugging Across Multiple Tools
**Example:** User reports "app is broken"
- Browser console shows React error
- Network tab shows 500 error
- Terminal has relevant stack trace
- **Problem:** Developer needs to manually correlate timestamps and piece together the story across 3 tools
- **Result:** Debugging takes 10x longer; reproduction steps are lost

### Reactive Problem Solving
**Example:** API call takes 2.3 seconds to load
- Developer doesn't notice until user complains
- Must manually investigate: query optimization? N+1 problem? Missing cache headers?
- No automated suggestions or quick fixes
- **Result:** Performance issues slip into production

---

## Why These Pain Points Are Critical (cont.)

### Port Conflicts & Service Management
**Example:** Starting dev server shows "Port 3000 already in use"
- Run `lsof -i :3000` to find process
- Find PID, run `kill -9 <PID>`
- Or manually change port in config
- Restart everything
- **Result:** Simple issue takes 2-3 minutes to resolve every time it happens

---

## The Solution: Unified Development Hub

### Single Pane of Glass
All development signals in one place:
- Terminal output
- Network requests
- Console logs & errors
- Service health status
- AI-powered suggestions

### Key Principle
**Bring the tools to the developer, not the developer to the tools**

---

## Features: Layout & Navigation

### 3-Pane Layout
```
┌──────────────────────────────────────────────┐
│  Project: nextjs-app  │ Run Profile ▼ │ Share│
├──────────┬───────────────────────────────────┤
│ SERVICES │ Terminal │ Preview │ Network │... │
│          ├───────────────────────────────────┤
│  web     │                                   │
│  (3000)  │    [Active Tab Content]           │
│  ● ▶ ■   │                                   │
│          │                                   │
│  api     │                                   │
│  (5173)  │                                   │
│  ● ▶ ■   │                                   │
│          │                                   │
│  PORTS   │                                   │
│  3000    │                                   │
│  5173    │                                   │
└──────────┴───────────────────────────────────┘
```

---

## Features: Services & Ports Sidebar

### Services Management
- **Visual status indicators:** Stopped / Starting / Healthy / Degraded
- **One-click controls:** Play/Stop buttons for each service
- **Health monitoring:** Live status dots with hover details
- **Last log preview:** Quick glance at service output

### Port Conflict Resolution
- **Automatic detection:** Shows which port is in use by what process
- **One-click fix:** "Fix conflict" button kills orphaned process or suggests alternate port
- **Clear ownership:** See which service owns which port

---

## Features: Enhanced Terminal

### Canned Commands (Demo Mode)
- `npm run dev` → Auto-starts services, shows logs, offers "Open Preview" toast
- `curl /api/slow` → Logs slow request, triggers AI suggestion
- `curl /api/fail` → Simulates 500 error with console output
- `throw error` → Emits JS runtime error with stack trace
- `status` → Shows service + port table
- `share preview` → Opens share modal

### Rich Output
- Timestamps on every line
- Log level indicators (info/warn/error)
- Scrollback history
- Contextual linking to other tabs

---

## Features: Browser Preview Tab

### Embedded Preview
Static app simulation with interactive elements:

**Interactive Triggers:**
- **"Simulate Click"** button
  - Logs `console.info("Clicked CTA")`
  - Fires `/api/track` POST (201, 45ms)
  
- **"Simulate React error"** button
  - Triggers error in Console + Timeline
  - Shows stack trace with source mapping
  
- **"Simulate slow route"** button
  - Fires `/api/slow` GET (2200ms)
  - Auto-triggers Agent Suggestion

---

## Features: Network Tab

### Request Table
- **Columns:** Time, Method, URL, Status, Duration (ms)
- **Filters:** By status code, HTTP method
- **Search:** Find requests by URL pattern

### Detailed Inspector
- Click any row → Side drawer opens
- View request/response headers
- Inspect request/response body
- Fake but realistic JSON payloads

**No more switching to browser DevTools!**

---

## Features: Console Tab

### Log Viewer
- **Columns:** Time, Level, Message, Source Location
- **Log levels:** log / info / warn / error
- **Source links:** File:line references (clickable in full version)

### Stack Inspector
- Click error → Side drawer with stack frames
- **"Open in editor"** button (shows intent for real integration)
- Symbolicated frames with source mapping

**All console output captured without leaving Warp**

---

## Features: Timeline Tab

### Unified Event Stream
Time-ordered view of **everything happening** in your dev environment:
- Terminal commands & output
- Network requests
- Console logs
- Service state changes
- AI Agent suggestions

### Source Chips
Each event tagged with origin:
- 🖥️ `terminal`
- 🌐 `network`
- 📝 `console`
- ⚙️ `service`

**The complete story of your development session in one view**

---

## Features: AI Agent Suggestions

### Proactive Problem Detection

**Trigger 1: Slow Request (>1500ms)**
- **Card:** "Investigate slow request"
- **Details:** Highlights waterfall, suggests caching
- **Actions:**
  - "Generate repro (HAR + curl)" → Modal with HAR JSON + curl command
  - "Open related logs" → Filters terminal to relevant lines

---

## Features: AI Agent Suggestions (cont.)

**Trigger 2: HTTP 500 Error**
- **Card:** "Create minimal repro"
- **Details:** Captured console + request payload
- **Actions:**
  - "Draft GitHub issue" → Pre-filled issue with steps, expected vs actual

**Trigger 3: React Error**
- **Card:** "Map error to source"
- **Actions:**
  - "Show source location" → Opens Console with symbolicated frame

### Floating Panel
Suggestions appear inline in Timeline **and** in a top-right floating panel for visibility

---

## Technical Implementation

### Stack
- **Frontend:** React + Vite + TypeScript
- **Styling:** Tailwind CSS + shadcn/ui components
- **Icons:** lucide-react
- **Animations:** Framer Motion
- **State:** Zustand/Redux or React Context

### Data Model (In-Memory)
```typescript
Service: { id, name, port, status, lastLog }
LogLine: { id, tsISO, source, level, text }
NetEvent: { id, tsISO, method, url, status, ms }
ConsoleEvent: { id, tsISO, level, message, file, line, stack }
TimelineItem: union of above + agent suggestions
```

---

## Demo Scenarios

### Scenario 1: Starting Development
1. User runs `npm run dev` in terminal
2. Services sidebar shows "web" transitioning: Stopped → Starting → Healthy
3. Toast appears: "Preview available on http://localhost:3000"
4. Click "Open Preview" → Preview tab opens with running app

### Scenario 2: Debugging Performance Issue
1. User clicks "Simulate slow route" in Preview
2. Network tab shows `/api/slow` GET (2200ms) in red
3. Agent Suggestion appears: "Investigate slow request"
4. User clicks "Generate repro" → Gets HAR file + curl command
5. User clicks "Open related logs" → Terminal auto-filters to relevant output

---

## Demo Scenarios (cont.)

### Scenario 3: Handling Port Conflict
1. User tries `npm run dev`
2. Terminal shows "Port 3000 already in use"
3. Ports sidebar shows conflict indicator
4. User clicks "Fix conflict" button
5. System suggests: "Kill orphaned PID 12345" or "Use port 3001 instead"
6. One-click resolution applied
7. Service starts successfully

### Scenario 4: React Error Investigation
1. User clicks "Simulate React error" in Preview
2. Console tab shows error with stack trace
3. Timeline shows correlated network request that may have caused it
4. Agent Suggestion: "Map error to source"
5. User clicks → Console drawer opens with exact file:line location

---

## Key Benefits

### For Developers
- ✅ **Reduced context switching** → Stay in flow state
- ✅ **Faster debugging** → All signals in one place
- ✅ **Proactive problem detection** → AI catches issues before users do
- ✅ **One-click fixes** → Common issues resolved instantly

### For Teams
- ✅ **Reproducible bugs** → Automatic HAR/curl generation
- ✅ **Better issue reports** → Pre-filled with complete context
- ✅ **Knowledge sharing** → Share preview links with full dev context

---

## Why This Matters

### Current Reality
Developers spend **30-40% of their time** just navigating between tools and piecing together information

### With Warp Preview + Services Mock
- **Unified interface** reduces tool switching by 80%
- **AI suggestions** cut debugging time in half
- **Automated repro** makes bug reports 10x better
- **Service visibility** eliminates "is it running?" questions

### Result
**Developers spend more time building, less time fighting their tools**

---

## Next Steps

### MVP Scope (This Demo)
- [x] Canned terminal commands
- [x] Simulated Preview with fake events
- [x] Network/Console/Timeline tabs
- [x] Services & Ports sidebar
- [x] AI Agent suggestion cards

### Future Vision
- Real shell execution
- Actual browser engine integration (CDP)
- Live service discovery & management
- Advanced AI agents (error analysis, performance optimization)
- Collaborative debugging (multi-user sessions)

---

## Questions?

**Demo ready for interviews**

Contact: [Your Name]
Project: Warp Preview + Services Mock
