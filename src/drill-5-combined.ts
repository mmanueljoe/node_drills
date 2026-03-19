// Drill 5: Combined - Promises + Events + Closures + Streams
// Goal: Put all patterns together (mirrors echo-server structure)

import { EventEmitter } from 'node:events'
import { createReadStream, promises as fs } from 'node:fs'

// ============================================================================
// PART A: Promise-Based File Logger
// ============================================================================

async function saveData(data: any): Promise<void> {
  return new Promise((resolve, reject) => {
    const jsonString = JSON.stringify(data);

    fs.appendFile('data/log.json', jsonString + '\n');

    resolve();

    reject(new Error('Failed to save data'));

  })
}

async function partA(): Promise<void> {
  // Call saveData twice with objects
  // - { name: 'Alice', age: 25 }
  // - { name: 'Bob', age: 30 }
  const data1 = { name: 'Alice', age: 25 }
  const data2 = { name: 'Bob', age: 30 }

  await saveData(data1);
  await saveData(data2);


  // Read file and log contents
  const content = await fs.readFile('data/log.json', 'utf-8')
  console.log('Saved data:\n', content)
}

// ============================================================================
// PART B: Event Listener with State Accumulation (Closure)
// ============================================================================

function partB(): void {
  let total: number = 0


  // Create emitter
  const calculator = new EventEmitter()

  // Register listener
  calculator.on('number', (n: number) => {
    total += n
  })

  // Emit multiple numbers
  calculator.emit('number', 5)
  calculator.emit('number', 10)
  calculator.emit('number', 15)

  // Log total
  console.log('Total:', total)
  // Expected: 30
}

// ============================================================================
// PART C: Stream with Promise Wrapper
// ============================================================================

// Create function readFileStream(filename: string): Promise<string>
// Inside:
//   - Return new Promise((resolve, reject) => { ... })
//   - Declare let content: string = ''
//   - Create stream
//   - Listen to 'data': accumulate chunks
//   - Listen to 'end': resolve(content)
//   - Listen to 'error': reject(error)
function readFileStream(filename: string): Promise<string> {
  return new Promise((resolve, reject) => {
    let content: string = '';

    let stream = createReadStream(filename, { encoding: 'utf-8'});

    stream.on('data', (chunk: string | Buffer) => {
      content += chunk
    })

    stream.on('end', () => {
      resolve(content)
    })

    stream.on('error', (error: Error) => {
      reject(error)
    })
  });
}

async function partC(): Promise<void> {
  const content = await readFileStream('data/sample.txt')

  // Log content length and first 50 characters
  console.log('Content length:', content.length)
  console.log('First 50 characters:', content.slice(0, 50))
}

// ============================================================================
// PART D: Request Logger with Events (Accumulation Pattern)
// ============================================================================

interface Request {
  method: string
  path: string
  body?: any
}

function partD(): void {
  let logs: any[] = []


  const server = new EventEmitter()

  // Register listener
  server.on('request', (req: Request) => {
    const logEntry = {
      timestamp: new Date().toISOString(),
      ...req
    }
    logs.push(logEntry)
  })

  // Emit multiple requests
  server.emit('request', { method: 'GET', path: '/api/users' })
  server.emit('request', { method: 'POST', path: '/api/users', body: { name: 'John' } })

  // Log accumulated logs
  console.log('Logs count:', logs.length)
  console.log('First log method:', logs[0].method)
}

// ============================================================================
// PART E: Async Request Logger (Events + Promises + File I/O)
// ============================================================================

async function saveRequestLog(req: any): Promise<void> {
  await fs.appendFile('data/request-log.json', JSON.stringify(req) + '\n');
}

async function partE(): Promise<void> {

  const logger = new EventEmitter()

  // Register async listener
  logger.on('request', async (req: any) => {
    await saveRequestLog(req)
    console.log('Logged:', req.method, req.path)
  })

  // Emit requests
  logger.emit('request', { method: 'GET', path: '/home', timestamp: new Date().toISOString() })
  logger.emit('request', { method: 'POST', path: '/api/data', timestamp: new Date().toISOString() })

  // Wait a bit for async operations
  await new Promise((resolve) => setTimeout(resolve, 100))

  // Read log file and verify
  const content = await fs.readFile('data/request-log.json', 'utf-8')
  console.log('Request logs:\n', content)
}

// ============================================================================
// MAIN FUNCTION
// ============================================================================

async function main(): Promise<void> {
  console.log("=== Drill 5: Combined ===\n")

  await partA()
  console.log()

  partB()
  console.log()

  await partC()
  console.log()

  partD()
  console.log()

  await partE()
  console.log()

  console.log("\nDrill 5 complete!")
}

try{
  await main()

}catch(error){
  console.error("Error:", error)
  process.exit(1)
}