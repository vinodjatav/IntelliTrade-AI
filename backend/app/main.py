from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime, timedelta
import random
import uuid

app = FastAPI(
    title="IntelliTrade AI API",
    description="AI-Powered DeFi Trading Platform built on Hathor Network",
    version="1.0.0"
)

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # React frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Root endpoint
@app.get("/")
def root():
    return {"message": "IntelliTrade AI API - Powered by Hathor Network"}

# Health check
@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "IntelliTrade AI"}

# Portfolio endpoints
@app.get("/api/portfolio")
def get_portfolio():
    """Get portfolio overview data"""
    return {
        "total_value": 245750.50,
        "active_trades": 7,
        "ai_performance": 18.7,
        "risk_score": 35,
        "daily_change": 2.3,
        "weekly_change": 12.4,
        "monthly_change": 18.7,
        "last_updated": datetime.now().isoformat()
    }

@app.get("/api/portfolio/history")
def get_portfolio_history(days: int = Query(30, description="Number of days to fetch history")):
    """Get portfolio performance history"""
    history_data = []
    base_value = 180000
    current_value = base_value

    for i in range(days):
        date = datetime.now() - timedelta(days=days-i)
        # Simulate realistic portfolio growth with volatility
        daily_change = random.uniform(-0.03, 0.05)  # -3% to +5% daily change
        current_value *= (1 + daily_change)

        history_data.append({
            "timestamp": date.isoformat(),
            "value": round(current_value, 2),
            "label": date.strftime("%b %d")
        })

    return history_data

@app.get("/api/portfolio/allocation")
def get_portfolio_allocation():
    """Get portfolio asset allocation"""
    return [
        {"asset": "HTR", "percentage": 45, "value": 110588.23},
        {"asset": "ETH", "percentage": 25, "value": 61437.63},
        {"asset": "BTC", "percentage": 20, "value": 49150.10},
        {"asset": "USDT", "percentage": 10, "value": 24574.54}
    ]

# Trading endpoints
@app.get("/api/trades")
def get_trades(limit: int = Query(50, description="Maximum number of trades to return")):
    """Get trading history"""
    trades = []

    for i in range(min(limit, 20)):  # Return up to 20 trades
        trade_id = f"TRD{str(uuid.uuid4())[:8].upper()}"
        trade_type = random.choice(["BUY", "SELL"])
        pair = random.choice(["HTR/USDT", "ETH/HTR", "BTC/USDT"])
        status = random.choice(["COMPLETED", "EXECUTING", "CANCELLED"])

        trades.append({
            "id": trade_id,
            "pair": pair,
            "type": trade_type,
            "amount": random.randint(100, 10000),
            "price": round(random.uniform(0.1, 2.5), 4),
            "status": status,
            "ai_confidence": round(random.uniform(0.6, 0.95), 2),
            "timestamp": (datetime.now() - timedelta(hours=random.randint(1, 72))).isoformat(),
            "profit_loss": round(random.uniform(-500, 1500), 2) if status == "COMPLETED" else None
        })

    return trades

@app.post("/api/trades/execute")
def execute_trade(trade_data: dict):
    """Execute a new trade"""
    return {
        "id": f"TRD{str(uuid.uuid4())[:8].upper()}",
        "pair": trade_data.get("pair", "HTR/USDT"),
        "type": trade_data.get("type", "BUY"),
        "amount": trade_data.get("position_size", 1000),
        "price": round(random.uniform(0.5, 0.6), 4),
        "status": "EXECUTING",
        "ai_confidence": 0.87,
        "timestamp": datetime.now().isoformat(),
        "strategy": trade_data.get("strategy", "momentum")
    }

@app.get("/api/positions")
def get_positions():
    """Get active trading positions"""
    return [
        {
            "id": "POS001",
            "symbol": "HTR/USDT",
            "type": "LONG",
            "size": 50000,
            "entry_price": 0.495,
            "current_price": 0.524,
            "profit_loss": 1450.00,
            "profit_loss_percentage": 5.86,
            "status": "OPEN",
            "ai_status": "AI Monitoring",
            "created_at": (datetime.now() - timedelta(days=3)).isoformat()
        },
        {
            "id": "POS002",
            "symbol": "ETH/HTR",
            "type": "SHORT",
            "size": 2.5,
            "entry_price": 5680.45,
            "current_price": 5623.12,
            "profit_loss": 143.33,
            "profit_loss_percentage": 1.01,
            "status": "OPEN",
            "ai_status": "AI Optimizing",
            "created_at": (datetime.now() - timedelta(days=1)).isoformat()
        }
    ]

@app.post("/api/positions/{position_id}/close")
def close_position(position_id: str):
    """Close a trading position"""
    return {
        "message": f"Position {position_id} closed successfully",
        "closed_at": datetime.now().isoformat(),
        "final_pnl": round(random.uniform(-100, 500), 2)
    }

@app.get("/api/strategies")
def get_strategies():
    """Get available trading strategies"""
    return [
        {
            "id": "momentum",
            "name": "Momentum Trading",
            "type": "momentum",
            "description": "AI-driven momentum trading based on price trends and volume analysis",
            "risk_level": "medium",
            "expected_return": 15.5,
            "ai_confidence": 0.85
        },
        {
            "id": "mean_reversion",
            "name": "Mean Reversion",
            "type": "mean_reversion",
            "description": "Statistical arbitrage strategy identifying overbought/oversold conditions",
            "risk_level": "low",
            "expected_return": 8.2,
            "ai_confidence": 0.92
        },
        {
            "id": "arbitrage",
            "name": "Cross-Exchange Arbitrage",
            "type": "arbitrage",
            "description": "Exploit price differences across multiple exchanges",
            "risk_level": "low",
            "expected_return": 12.1,
            "ai_confidence": 0.94
        },
        {
            "id": "grid",
            "name": "Grid Trading",
            "type": "grid",
            "description": "Automated grid trading for sideways markets",
            "risk_level": "high",
            "expected_return": 22.3,
            "ai_confidence": 0.78
        }
    ]

@app.get("/api/market/{symbol}")
def get_market_data(symbol: str):
    """Get market data for a trading pair"""
    # Simulate different prices for different symbols
    if "HTR" in symbol.upper():
        base_price = 0.524
    elif "ETH" in symbol.upper():
        base_price = 2485.50
    elif "BTC" in symbol.upper():
        base_price = 43750.25
    else:
        base_price = 1.0

    change_24h = random.uniform(-0.1, 0.15)
    current_price = base_price * (1 + change_24h)

    return {
        "symbol": symbol.upper(),
        "price": round(current_price, 4),
        "change_24h": round(current_price - base_price, 4),
        "change_percentage_24h": round(change_24h * 100, 2),
        "volume_24h": random.randint(500000, 2000000),
        "market_cap": random.randint(100000000, 500000000),
        "last_updated": datetime.now().isoformat()
    }

# Security endpoints
@app.get("/api/security/status")
def get_security_status():
    """Get overall security system status"""
    return {
        "status": "SECURE",
        "threats_detected": 0,
        "systems_operational": 5,
        "last_scan": datetime.now().isoformat(),
        "active_monitors": 12
    }

@app.get("/api/security/alerts")
def get_security_alerts():
    """Get security alerts"""
    return [
        {
            "id": "ALERT001",
            "type": "MEDIUM_RISK",
            "address": "HTR_XYZ789...45",
            "risk_score": 64,
            "description": "High frequency trading detected",
            "timestamp": (datetime.now() - timedelta(minutes=15)).isoformat(),
            "acknowledged": False,
            "activity_type": "High frequency",
            "last_seen": "15 minutes ago",
            "status": "MONITORING"
        },
        {
            "id": "ALERT002",
            "type": "LOW_RISK",
            "address": "HTR_DEF456...12",
            "risk_score": 25,
            "description": "New address added to monitoring list",
            "timestamp": (datetime.now() - timedelta(minutes=45)).isoformat(),
            "acknowledged": True,
            "activity_type": "New address",
            "last_seen": "45 minutes ago",
            "status": "APPROVED"
        }
    ]

@app.get("/api/security/risk-analysis")
def get_risk_analysis():
    """Get risk analysis for monitored addresses"""
    return [
        {
            "address": "HTR_ABC123...89",
            "risk_score": 87,
            "activity_type": "Unusual patterns",
            "last_seen": "2 minutes ago",
            "status": "BLOCKED",
            "transactions_count": 156,
            "first_seen": "2 days ago"
        },
        {
            "address": "HTR_XYZ789...45",
            "risk_score": 64,
            "activity_type": "High frequency",
            "last_seen": "15 minutes ago", 
            "status": "MONITORING",
            "transactions_count": 892,
            "first_seen": "1 week ago"
        }
    ]

@app.put("/api/security/alerts/{alert_id}/acknowledge")
def acknowledge_alert(alert_id: str):
    """Acknowledge a security alert"""
    return {
        "message": f"Alert {alert_id} acknowledged",
        "acknowledged_at": datetime.now().isoformat()
    }

@app.post("/api/security/report")
def report_suspicious_activity(report_data: dict):
    """Report suspicious activity"""
    return {
        "report_id": f"RPT{str(uuid.uuid4())[:8].upper()}",
        "status": "submitted",
        "message": "Suspicious activity report submitted successfully",
        "submitted_at": datetime.now().isoformat()
    }

# AI endpoints
@app.get("/api/ai/insights")
def get_ai_insights():
    """Get AI-generated insights and recommendations"""
    return [
        {
            "id": f"INSIGHT{random.randint(100, 999)}",
            "type": "RECOMMENDATION",
            "title": "Portfolio Rebalancing",
            "message": "AI recommends increasing HTR exposure by 15% based on current market conditions and momentum indicators",
            "confidence": 0.85,
            "priority": "HIGH",
            "timestamp": datetime.now().isoformat(),
            "data": {"recommended_allocation": {"HTR": 60, "ETH": 25, "BTC": 15}}
        },
        {
            "id": f"INSIGHT{random.randint(100, 999)}",
            "type": "PREDICTION",
            "title": "Market Sentiment",
            "message": "Bullish sentiment detected across DeFi tokens. Expected 12% growth in next 7 days based on social sentiment and on-chain metrics",
            "confidence": 0.78,
            "priority": "MEDIUM",
            "timestamp": (datetime.now() - timedelta(minutes=30)).isoformat(),
            "data": {"predicted_growth": 0.12, "timeframe": "7d"}
        },
        {
            "id": f"INSIGHT{random.randint(100, 999)}",
            "type": "ALERT",
            "title": "Volatility Warning",
            "message": "High volatility expected in next 24h due to correlation patterns with major market movements",
            "confidence": 0.92,
            "priority": "HIGH",
            "timestamp": (datetime.now() - timedelta(hours=1)).isoformat(),
            "data": {"volatility_index": 0.85, "duration": "24h"}
        }
    ]

@app.post("/api/ai/ask")
def ask_ai(query_data: dict):
    """Interactive AI chat interface"""
    question = query_data.get("question", "")
    context = query_data.get("context", "")

    # Simple AI response simulation
    responses = [
        "Based on current market analysis, HTR shows strong momentum with 85% confidence. Consider increasing allocation by 10-15%.",
        "Your portfolio risk level is optimal at 35/100. The AI recommends maintaining current diversification strategy.",
        "Market volatility is expected to decrease in the next 48 hours. This could be a good entry point for momentum strategies.",
        "Current HTR price trend suggests a potential 12-18% upside in the next 7 days based on technical indicators.",
        "Your trading performance is outperforming the market by 8.3%. The AI suggests continuing with current strategies."
    ]

    return {
        "answer": random.choice(responses) + f" This analysis takes into account your current {context}.",
        "confidence": round(random.uniform(0.75, 0.95), 2),
        "sources": ["Market Data Analysis", "Historical Patterns", "Risk Assessment Model"],
        "recommendations": [
            "Consider rebalancing portfolio allocation",
            "Monitor volatility indicators closely",
            "Review stop-loss levels for open positions"
        ],
        "timestamp": datetime.now().isoformat()
    }

@app.get("/api/ai/predictions")
def get_ai_predictions(symbol: str = Query("HTR", description="Trading symbol")):
    """Get AI market predictions"""
    base_prices = {"HTR": 0.524, "ETH": 2485.50, "BTC": 43750.25}
    current_price = base_prices.get(symbol.upper(), 1.0)

    return [
        {
            "symbol": symbol.upper(),
            "timeframe": "7d",
            "predicted_price": round(current_price * random.uniform(1.1, 1.4), 4),
            "current_price": current_price,
            "change_percentage": round(random.uniform(10, 40), 1),
            "confidence": round(random.uniform(0.7, 0.9), 2),
            "factors": ["Technical analysis", "Market sentiment", "Volume patterns"]
        },
        {
            "symbol": symbol.upper(),
            "timeframe": "30d",
            "predicted_price": round(current_price * random.uniform(1.3, 1.8), 4),
            "current_price": current_price,
            "change_percentage": round(random.uniform(30, 80), 1),
            "confidence": round(random.uniform(0.6, 0.8), 2),
            "factors": ["Long-term trends", "Adoption metrics", "DeFi growth"]
        }
    ]

@app.get("/api/ai/optimize")
def get_portfolio_optimization():
    """Get AI portfolio optimization suggestions"""
    return [
        {
            "type": "REBALANCE",
            "title": "Increase HTR Allocation",
            "description": "Rebalance recommended: Increase HTR allocation to 50% for optimal risk-adjusted returns",
            "expected_benefit": "Improved Sharpe ratio by 0.15",
            "confidence": 0.87,
            "priority": "HIGH"
        },
        {
            "type": "OPPORTUNITY",
            "title": "Liquidity Pool Opportunity",
            "description": "New high-yield opportunity: HTR-USDT liquidity pool offering 18% APY",
            "expected_benefit": "18% annual yield with moderate risk",
            "confidence": 0.76,
            "priority": "MEDIUM"
        },
        {
            "type": "RISK_ALERT",
            "title": "Correlation Risk",
            "description": "High correlation detected between current positions. Diversification recommended",
            "expected_benefit": "Reduced portfolio volatility by 20%",
            "confidence": 0.91,
            "priority": "HIGH"
        }
    ]

@app.get("/api/ai/performance")
def get_ai_performance():
    """Get AI model performance metrics"""
    return {
        "accuracy": 0.847,
        "precision": 0.823,
        "recall": 0.891,
        "f1_score": 0.856,
        "total_predictions": 1247,
        "correct_predictions": 1056,
        "model_version": "v2.3.1",
        "last_updated": (datetime.now() - timedelta(hours=6)).isoformat(),
        "training_data_size": 50000,
        "prediction_latency_ms": 145
    }

# Run the application
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)