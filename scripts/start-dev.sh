#!/bin/bash

echo "🚀 Starting IntelliTrade AI Development Environment"
echo "=================================================="

# Get the project directory
PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$PROJECT_DIR"

# Start Hathor network
echo "Starting Hathor nano-testnet..."
cd nano-env-example
docker-compose up -d
cd ..

echo "Waiting for Hathor network to start..."
sleep 10

# Start backend
echo "Starting FastAPI backend..."
source intellitrade-env/bin/activate
cd backend
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000 &
BACKEND_PID=$!
echo "Backend PID: $BACKEND_PID"
cd ..

sleep 5

# Start frontend
echo "Starting React frontend..."
cd frontend
npm start &
FRONTEND_PID=$!
echo "Frontend PID: $FRONTEND_PID"
cd ..

echo ""
echo "✅ Development environment started!"
echo "📱 Frontend: http://localhost:3000"
echo "🔧 Backend API: http://localhost:8000"
echo "🔗 Hathor Node: http://localhost:8080"
echo "📚 API Docs: http://localhost:8000/docs"
echo ""
echo "Press Ctrl+C to stop all services"

# Create PID file for cleanup
echo "$BACKEND_PID" > /tmp/intellitrade-backend.pid
echo "$FRONTEND_PID" > /tmp/intellitrade-frontend.pid

# Wait for interrupt
trap 'echo "Stopping services..."; 
      kill $(cat /tmp/intellitrade-backend.pid 2>/dev/null) 2>/dev/null;
      kill $(cat /tmp/intellitrade-frontend.pid 2>/dev/null) 2>/dev/null;
      cd nano-env-example && docker-compose down;
      rm -f /tmp/intellitrade-*.pid;
      exit' INT

wait
