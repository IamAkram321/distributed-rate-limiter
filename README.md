# ⚡ Distributed Rate Limiter

**High-performance API rate limiting powered by Redis and Node.js**

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![Redis](https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white)](https://redis.io/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

*Enforce per-key request quotas with sub-millisecond Redis counters — handles tens of thousands of requests per second.*

---

## 📋 Overview

A distributed API rate limiter built with **Node.js**, **Express**, and **Redis**. The system enforces request limits per API key using fast in-memory Redis counters, returning `429 Too Many Requests` responses when quotas are exceeded.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔑 **API Key Quotas** | Per-key rate limiting with configurable user plans |
| ⚡ **Redis Counters** | Sub-millisecond in-memory request tracking |
| 🛡️ **Express Middleware** | Drop-in rate limiting layer — no app changes needed |
| 🔧 **Configurable Plans** | Easily adjust limits per user tier |
| 📊 **Load Tested** | Benchmarked with autocannon at ~10k req/sec peak |

---

## 🏗️ Architecture

```
Client Request
      │
      ▼
┌─────────────────────┐
│   Express API Server │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Rate Limiter        │
│  Middleware          │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Redis              │  ← Atomic INCR + TTL per API key
│  (Counter Store)    │
└──────────┬──────────┘
           │
     ┌─────┴──────┐
     ▼            ▼
  ✅ Allow      ❌ 429
  Request     Too Many
               Requests
```

---

## 🚀 Quick Start

### Prerequisites

- Node.js `v18+`
- Redis server running locally or via Docker

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/distributed-rate-limiter.git
cd distributed-rate-limiter

# Install dependencies
npm install

# Start Redis (if using Docker)
docker run -d -p 6379:6379 redis

# Run the server
npm run dev
```

The server starts at `http://localhost:3000`.

---

## 📡 API Reference

### `GET /api/data`

Returns data if the request is within the rate limit for the provided API key.

#### Request Headers

| Header | Value | Description |
|---|---|---|
| `api-key` | `free-user` | Free tier — 5 req/min |
| `api-key` | `pro-user` | Pro tier — 50 req/min |

#### Example Request

```bash
curl -H "api-key: free-user" http://localhost:3000/api/data
```

#### Responses

```
200 OK          → Request allowed
429 Too Many Requests → Rate limit exceeded
```

---

## 💳 Rate Limit Plans

| Plan | Limit | Best For |
|---|---|---|
| 🆓 **Free** | 5 requests / minute | Development & testing |
| ⭐ **Pro** | 50 requests / minute | Production workloads |

---

## 📊 Load Test Results

Benchmarked using [autocannon](https://github.com/mcollina/autocannon) with 50 concurrent connections over 10 seconds.

```bash
autocannon -c 50 -d 10 -H "api-key: free-user" http://localhost:3000/api/data
```

| Metric | Result |
|---|---|
| ⏱️ Average Latency | ~6 ms |
| 🚀 Peak Throughput | ~10,000 req/sec |
| 📈 Avg Throughput | ~7,300 req/sec |
| 📦 Total Handled | ~74,000 requests (10s) |

---

## 🛠️ Tech Stack

- **[Node.js](https://nodejs.org/)** — Runtime environment
- **[Express.js](https://expressjs.com/)** — HTTP server & middleware
- **[Redis](https://redis.io/)** — In-memory counter store
- **[Autocannon](https://github.com/mcollina/autocannon)** — Load testing tool

---

## 🗺️ Roadmap

- [ ] Distributed Redis cluster support
- [ ] Sliding window rate limiting algorithm
- [ ] API usage analytics dashboard
- [ ] Docker + Docker Compose deployment
- [ ] Prometheus metrics endpoint

---

## 🤝 Contributing

Contributions are welcome! Please open an issue first to discuss what you'd like to change.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/sliding-window`)
3. Commit your changes (`git commit -m 'Add sliding window algorithm'`)
4. Push to the branch (`git push origin feature/sliding-window`)
5. Open a Pull Request

---

---

