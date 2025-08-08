# IntelliTrade AI

🤖 AI-Powered DeFi Trading Platform built on Hathor Network

## 🚀 Quick Start

### Prerequisites
- Python 3.9+
- Node.js 18+
- Docker & Docker Compose
- Git

### Setup
1. Run the quick setup script:
   ```bash
   ./setup.sh
   ```

2. Start the development environment:
   ```bash
   ./scripts/start-dev.sh
   ```

3. Access the applications:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - Hathor Node: http://localhost:8080

### Development

#### Backend Development
```bash
source intellitrade-env/bin/activate
cd backend
uvicorn app.main:app --reload
```

#### Frontend Development
```bash
cd frontend
npm start
```

#### AI Model Development
```bash
source intellitrade-env/bin/activate
jupyter notebook
```

## 📚 Documentation

- [Full Setup Guide](local-development-setup.md)
- [Project Concept](intellitrade-poc-guide.md)
- [Smart Contracts](smart-contracts/)
- [AI Models](ai-models/)

## 🏗️ Project Structure

```
intellitrade-ai/
├── smart-contracts/       # Nano contracts and blueprints
├── ai-models/             # AI/ML models and training scripts
├── backend/               # FastAPI backend
├── frontend/              # React frontend
├── data/                  # Data files and datasets
├── scripts/               # Utility scripts
├── config/                # Configuration files
└── docs/                  # Documentation
```

## 🔧 Available Scripts

- `./scripts/start-dev.sh` - Start all development services
- `./scripts/stop-dev.sh` - Stop all services
- `./scripts/test.sh` - Test all services
- `./scripts/deploy.sh` - Deploy to testnet (coming soon)

## 🧪 Testing

Run the test script to verify all services:
```bash
./scripts/test.sh
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details.
