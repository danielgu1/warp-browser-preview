# Warp Browser Preview Demo

An interactive development environment prototype showcasing Warp's AI-powered debugging capabilities with browser preview integration.

## Overview

This demo illustrates how Warp could integrate browser preview, console monitoring, and network inspection into a unified debugging experience with AI assistance. Think VS Code's debugging panes meets Warp's Agent Mode.

## Features

### 🔍 Debug View (Multi-Pane Layout)
The primary debugging interface with three synchronized panes:
- **Browser Preview** - Live application preview (left, full height)
- **Console Logs** - Real-time console.log/error/warn monitoring (top right)
- **Network Requests** - HTTP request/response inspection (bottom right)
- **Warp Agent Terminal** - Integrated terminal with AI context (bottom)

### 🤖 Context-Aware AI Assistant
- Click the 🤖 button on any console log or network request to add it to agent context
- Selected items appear as cards in the terminal pane
- Ask Warp Agent questions about your debugging context
- Agent understands the full context of selected errors, requests, and logs

### 💻 Terminal Integration
- Standalone terminal tab for traditional command-line work
- Integrated terminal in Debug View shows agent context cards
- Run commands like `npm run dev`, `status`, `curl /api/slow`
- Simulated service management and network debugging

### ⏱️ Timeline View
- Chronological view of all events (terminal, console, network, agent suggestions)
- Agent suggestions appear for slow requests (>2000ms) or server errors (500+)
- Quick access to generate HAR exports or draft GitHub issues

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Open http://localhost:5173
```

## Demo Workflow

1. **Open Debug View tab** - See the multi-pane debugging interface
2. **Simulate interactions** - Click buttons in the browser preview to generate events
3. **Add context** - Hover over console errors or network requests and click 🤖
4. **Ask questions** - Type in the terminal to ask Warp Agent about your debugging context
5. **Explore Timeline** - See all events chronologically with AI suggestions

## Architecture

Built with React + TypeScript + Vite

## Key Components

- **Terminal** (`src/components/Terminal.tsx`) - Command-line interface with agent context visualization
- **Preview** (`src/components/Preview.tsx`) - Mock browser preview with simulated interactions
- **Console** (`src/components/Console.tsx`) - Compact console log viewer
- **Network** (`src/components/Network.tsx`) - Compact network request inspector
- **Timeline** (`src/components/Timeline.tsx`) - Unified chronological event view
- **AgentPane** (`src/components/AgentPane.tsx`) - Context management for AI assistant

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast dev/build
- **Tailwind CSS** for styling
- **Zustand-style** context management

## Design Goals

1. **Context-aware debugging** - AI assistant that understands what you're investigating
2. **Multi-pane efficiency** - See everything relevant at once
3. **Natural workflow** - Select artifacts → ask questions → get answers
4. **IDE-like experience** - Familiar layout for developers
5. **Warp integration** - Feels like native Warp, not a separate tool
