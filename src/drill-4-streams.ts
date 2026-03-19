// Drill 4: Streams & File I/O with fs/promises
// Goal: Understand async file operations and streams

import { promises as fs, createReadStream  } from 'node:fs'

// ============================================================================
// PART A: Write File with fs/promises
// ============================================================================

//  Create function writeMessage(filename: string, message: string): Promise<void>
async function writeMessage(filename: string, message: string): Promise<void> {
  await fs.writeFile(filename, message);
}

async function partA(): Promise<void> {
  // Call writeMessage('data/output.txt', 'Hello File')
  await writeMessage('data/output.txt', 'Hello File');
  // Log 'File written'
  console.log('File written');
}

// ============================================================================
// PART B: Read File with fs/promises
// ============================================================================

async function readMessage(filename: string): Promise<string> {
  return await fs.readFile(filename, 'utf-8');
}

async function partB(): Promise<void> {
  const content = await readMessage('data/output.txt')

  // Log content
  console.log(content);
  // Expected: "Hello File"
}

// ============================================================================
// PART C: Append to File (Logging Pattern)
// ============================================================================

async function logLine(filename: string, line: string): Promise<void> {
  await fs.appendFile(filename, line + '\n');
}

async function partC(): Promise<void> {
  // Call logLine 3 times with different messages:
  // - 'First entry'
  logLine('data/log.txt', 'First entry');

  // - 'Second entry'
  logLine('data/log.txt', 'Second entry');

  // - 'Third entry'
  logLine('data/log.txt', 'Third entry');


  // Read the file back and log contents
  const content = await fs.readFile('data/log.txt', 'utf-8')
  console.log('Log file contents:\n', content)
}

// ============================================================================
// PART D: Stream - Reading Large File
// ============================================================================

function partD(): void {
  let fileContent: string = '';


  // Create stream from 'data/sample.txt'
  const stream = createReadStream('data/sample.txt', { encoding: 'utf-8' })

  // Listen to 'data' event and accumulate chunks
  stream.on('data', (chunk: string | Buffer) => {
    fileContent += chunk
  })

  // Listen to 'end' event and log total length
  stream.on('end', () => {
    console.log('Total content length:', fileContent.length)
  })

  // Listen to 'error' event
  stream.on('error', (error: Error) => {
    console.error('Stream error:', error.message)
  })
}

// ============================================================================
// PART E: JSON File Logging (Echo Server Pattern)
// ============================================================================
async function logRequest(method: string, path: string): Promise<void> {
  const requestObject = {
    method,
    path,
    timestamp: new Date().toISOString()
  }


  JSON.stringify(requestObject);

  await fs.appendFile('data/requests.json', JSON.stringify(requestObject) + '\n');
}

async function partE(): Promise<void> {
  // Call logRequest 2 times:
  logRequest('GET', '/api/users')
  logRequest('POST', '/api/users')

  // Read file and log contents
  const content = await fs.readFile('data/requests.json', 'utf-8')
  console.log('Requests log:\n', content)
}

// ============================================================================
// MAIN FUNCTION
// ============================================================================

async function main(): Promise<void> {
  console.log("=== Drill 4: Streams & File I/O ===\n")


  await partA()
  console.log()

  await partB()
  console.log()

  await partC()
  console.log()

  // partD()
  // Part D is synchronous setup, streams are async
  await new Promise((resolve) => setTimeout(resolve, 500)) // Wait for stream

  await partE()
  console.log()

  console.log("\nDrill 4 complete!")
}


try {
  await main();
} catch (error) {
  console.error("Error:", error);
  process.exit(1);
}
