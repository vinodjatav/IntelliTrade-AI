#!/bin/bash

echo "🛑 Stopping IntelliTrade AI Development Environment"

# Get the project directory
PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$PROJECT_DIR"

# Kill processes using PID files
if [ -f /tmp/intellitrade-backend.pid ]; then
    kill $(cat /tmp/intellitrade-backend.pid) 2>/dev/null
    rm -f /tmp/intellitrade-backend.pid
fi

if [ -f /tmp/intellitrade-frontend.pid ]; then
    kill $(cat /tmp/intellitrade-frontend.pid) 2>/dev/null
    rm -f /tmp/intellitrade-frontend.pid
fi

# Kill any remaining Node.js processes (React)
pkill -f "react-scripts start" 2>/dev/null

# Kill any remaining Python processes (FastAPI)
pkill -f "uvicorn" 2>/dev/null

# Stop Docker containers
cd nano-env-example
docker-compose down
cd ..

echo "✅ All services stopped"
