#!/bin/bash

echo "🧪 Testing IntelliTrade AI Services"
echo "=================================="

# Test Hathor node
echo "Testing Hathor node..."
if curl -s http://localhost:8080/v1a/status > /dev/null; then
    echo "✅ Hathor node is running"
else
    echo "❌ Hathor node is not responding"
fi

# Test backend API
echo "Testing backend API..."  
if curl -s http://localhost:8000/health > /dev/null; then
    echo "✅ Backend API is running"
else
    echo "❌ Backend API is not responding"
fi

# Test frontend
echo "Testing frontend..."
if curl -s http://localhost:3000 > /dev/null; then
    echo "✅ Frontend is running"
else
    echo "❌ Frontend is not responding"
fi

echo ""
echo "Test completed!"
