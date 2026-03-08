# Load Testing Benchmark

Tool used: autocannon

Command:

autocannon -c 50 -d 10 -H "api-key: free-user" http://localhost:3000/api/data

Test Configuration

Concurrent Users: 50  
Duration: 10 seconds  

Results

Average Latency: ~6 ms  
Peak Requests/sec: ~10,000  
Average Requests/sec: ~7,300  

Total Requests: ~74,000 in 10 seconds

Observation

The Redis-based rate limiter successfully throttled requests once the API key exceeded the configured request limit.  
The middleware handled thousands of requests per second while maintaining low latency.