# Distributed Rate Limiter

A distributed API rate limiter built with Node.js, Express, and Redis.  
The system enforces request limits per API key and uses Redis for fast in-memory counters.

## Features

- Redis-based request counting
- Express middleware rate limiting
- API-key based request quotas
- Configurable user plans
- Load tested using autocannon
- Low latency request handling

## Architecture

Client
   ↓
Express API Server
   ↓
Rate Limiter Middleware
   ↓
Redis (request counter store)
   ↓
Allow request OR return 429 response with rate-limit headers

## API Endpoint

GET /api/data

### Header

api-key: free-user  
or  
api-key: pro-user

## Example Request


GET http://localhost:3000/api/data

Headers:
api-key: free-user


## Rate Limits

| Plan | Limit |
|-----|------|
Free | 5 requests / minute |
Pro | 50 requests / minute |

## Load Testing

Tool used: autocannon

Command:


autocannon -c 50 -d 10 -H "api-key: free-user" http://localhost:3000/api/data


Results from benchmark:

- Average latency: ~6 ms
- Peak throughput: ~10,000 requests/sec
- Average throughput: ~7,300 requests/sec
- ~74k requests handled in 10 seconds

## Tech Stack

- Node.js
- Express.js
- Redis
- JavaScript
- Autocannon

## How to Run

Install dependencies:


npm install


Start Redis server.

Run the application:


npm run dev


Test endpoint:


http://localhost:3000/api/data


## Future Improvements

- Distributed Redis cluster support
- Sliding window algorithm
- API usage analytics dashboard
- Docker deployment