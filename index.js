import express from 'express'
import { configDotenv } from 'dotenv'
import client from 'prom-client'
configDotenv();

const app = express()
client.collectDefaultMetrics();

const PORT = process.env.PORT || 3001


const httpRequestsTotal = new client.Counter({
  name: 'http_requests_total',
  help: 'Total number of HTTP requests',
  labelNames: ['method', 'route', 'status'],
});

const httpRequestDuration = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'HTTP request duration in seconds',
  labelNames: ['method', 'route', 'status'],
  buckets: [0.05, 0.1, 0.3, 0.5, 1, 2, 5],
});

app.use((req, res, next) => {
  const end = httpRequestDuration.startTimer();
  res.on('finish', () => {
    const route = req.route ? req.baseUrl + req.route.path : 'unmatched';
    const labels = { method: req.method, route, status: res.statusCode };
    httpRequestsTotal.inc(labels);
    end(labels);
  });
  next();
});

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
});
app.get('/',(req,res)=>{
res.json({'status':'ball ji'})
})
app.get('/health',(req,res)=>{
    res.send('ok')
})
app.listen(PORT,()=>{
    console.log(`Server is running at ${PORT}`)
})