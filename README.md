# Node.js Fundamentals Drills Guide
## Master the 5 Core Patterns (TypeScript)

---

## Overview

**These 5 drills build the foundation for echo-server and beyond.** Each drill:
- Focuses on ONE concept
- Takes 15-20 min to implement
- Uses TypeScript (muscle memory)
- Tests immediately in terminal
- Builds toward real Node.js patterns

**Sequence:** Do them in order. They interconnect.

---

## Project Setup (Same for All Drills)

### Directory Structure
```
node-drills/
├── src/
│   ├── drill-1-promises.ts
│   ├── drill-2-events.ts
│   ├── drill-3-closures.ts
│   ├── drill-4-streams.ts
│   └── drill-5-combined.ts
├── package.json
├── tsconfig.json
└── data/
    └── sample.txt
```

### Package.json
```json
{
  "name": "node-drills",
  "type": "module",
  "scripts": {
    "build": "tsc",
    "drill:1": "tsx src/drill-1-promises.ts",
    "drill:2": "tsx src/drill-2-events.ts",
    "drill:3": "tsx src/drill-3-closures.ts",
    "drill:4": "tsx src/drill-4-streams.ts",
    "drill:5": "tsx src/drill-5-combined.ts"
  },
  "devDependencies": {
    "@types/node": "^20.10.0",
    "typescript": "^5.3.0",
    "tsx": "^4.7.0"
  }
}
```

### tsconfig.json
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ES2020",
    "moduleResolution": "bundler",
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules"]
}
```

### Setup Commands
```bash
mkdir node-drills && cd node-drills
pnpm init
pnpm add -D typescript @types/node tsx
mkdir src data
# Copy package.json and tsconfig.json above
# Create each drill file in src/
# Create sample.txt in data/
pnpm drill:1  # Run drill 1
pnpm drill:2  # Run drill 2
# etc.
```

---

## DRILL 1: Promises (Manual Construction)

**Goal:** Understand `new Promise((resolve, reject) => {})` pattern—the foundation.

**Why it matters:** All Node.js async code uses promises. You need to *build* them, not just use them.

### Drill Structure

#### Part A: Resolve a Promise (Synchronous)
**Task:** Create a promise that resolves immediately with a value

**Steps:**
1. Create function `simplePromise(): Promise<string>`
2. Return `new Promise((resolve, reject) => { ... })`
3. Inside, call `resolve("Hello from promise")`
4. In main code, use `await` to get the value
5. Log the result
6. Test: Should print "Hello from promise" instantly

---

#### Part B: Resolve After Delay (Async Pattern)
**Task:** Promise that resolves after waiting

**Steps:**
1. Create function `delayedPromise(ms: number): Promise<string>`
2. Return `new Promise((resolve, reject) => { ... })`
3. Inside, use `setTimeout()` to delay
4. After delay, call `resolve("Done waiting")`
5. In main, `await delayedPromise(2000)` and log
6. Test: Should wait 2 seconds then print

---

#### Part C: Reject on Error
**Task:** Promise that rejects when something fails

**Steps:**
1. Create function `failingPromise(): Promise<string>`
2. Check a condition (e.g., `Math.random() > 0.5`)
3. If true, call `resolve("Success")`
4. If false, call `reject(new Error("Failed randomly"))`
5. In main, use try/catch around `await failingPromise()`
6. Catch block logs the error message
7. Test: Run multiple times, sometimes succeeds, sometimes fails

---

#### Part D: Resolve with Complex Data
**Task:** Promise that resolves with an object (like real APIs)

**Steps:**
1. Create interface: `User { id: number, name: string, email: string }`
2. Create function `fetchUser(id: number): Promise<User>`
3. Return promise that resolves with user object after 500ms delay
4. In main, `const user = await fetchUser(1)`
5. Log user.name and user.email
6. Test: Should log the user details

---

#### Part E: Promise Chain (Optional Bonus)
**Task:** Multiple promises in sequence

**Steps:**
1. Create `step1(): Promise<string>` — resolves with "Step 1 done"
2. Create `step2(input: string): Promise<string>` — takes input, returns "Step 2 done"
3. In main, `await step1()` then `await step2(result)`
4. Log both results
5. Test: Both messages print in order

---

### Expected Behavior
```
Drill 1 Output:
Hello from promise
Done waiting
Success
User: Joe, Email: joe@example.com
Step 1 done
Step 2 done
```

### Key Concepts
- `resolve()` and `reject()` are callbacks, not return statements
- `await` pauses execution until promise settles
- try/catch works with async/await
- Promises are the foundation of Node.js async

---

## DRILL 2: Event Listeners & EventEmitter

**Goal:** Master `.on()`, `.once()`, `.emit()` pattern—core to Node.js streams.

**Why it matters:** Streams, HTTP servers, file watchers all use events. This is NOT React event handlers.

### Drill Structure

#### Part A: Basic EventEmitter
**Task:** Create emitter, listen, emit

**Steps:**
1. Import `EventEmitter` from `'node:events'`
2. Create instance: `const emitter = new EventEmitter()`
3. Register listener: `emitter.on('message', (data: string) => { ... })`
4. In listener, log: `Received: ${data}`
5. Emit event: `emitter.emit('message', 'Hello World')`
6. Test: Should print "Received: Hello World"

---

#### Part B: Multiple Listeners (Same Event)
**Task:** One event, multiple listeners

**Steps:**
1. Create emitter
2. Register first listener: `emitter.on('data', (val) => console.log('Listener 1:', val))`
3. Register second listener: `emitter.on('data', (val) => console.log('Listener 2:', val))`
4. Emit once: `emitter.emit('data', 'test')`
5. Test: Both listeners fire for single emit

---

#### Part C: One-Time Listener (`.once()`)
**Task:** Listener that fires only once then removes itself

**Steps:**
1. Create emitter
2. Register with `.once()`: `emitter.once('greeting', (name: string) => console.log('Hello', name))`
3. Emit twice: 
   - `emitter.emit('greeting', 'Alice')`
   - `emitter.emit('greeting', 'Bob')`
4. Test: Only "Hello Alice" prints, second emit ignored

---

#### Part D: Data Accumulation Pattern (Like Streams)
**Task:** Accumulate data from multiple events

**Steps:**
1. Create emitter
2. Create `let chunks: string[] = []` (outer scope)
3. Register listener: `emitter.on('chunk', (data: string) => chunks.push(data))`
4. Emit multiple chunks:
   - `emitter.emit('chunk', 'Hello')`
   - `emitter.emit('chunk', ' ')`
   - `emitter.emit('chunk', 'World')`
5. Log accumulated: `chunks.join('')`
6. Test: Should print "Hello World"

---

#### Part E: Removing Listeners
**Task:** Remove a listener, verify it stops responding

**Steps:**
1. Create emitter
2. Define named function: `const myListener = (val: string) => console.log(val)`
3. Register: `emitter.on('test', myListener)`
4. Emit: `emitter.emit('test', 'First')`
5. Remove: `emitter.off('test', myListener)`
6. Emit again: `emitter.emit('test', 'Second')`
7. Test: Only "First" prints, "Second" ignored

---

### Expected Behavior
```
Drill 2 Output:
Received: Hello World
Listener 1: test
Listener 2: test
Hello Alice
Hello World
First
```

### Key Concepts
- `.on()` = register listener
- `.once()` = register listener that fires once
- `.emit()` = trigger event
- `.off()` = unregister listener
- Multiple listeners fire in registration order
- This pattern powers Node.js streams

---

## DRILL 3: Closures & State Accumulation

**Goal:** Master outer variables in callbacks—critical for streams and event listeners.

**Why it matters:** You need to accumulate data across multiple function calls. Closures are how.

### Drill Structure

#### Part A: Basic Closure (Outer Variable)
**Task:** Callback modifies outer variable

**Steps:**
1. Create `let counter: number = 0` (outside function)
2. Create function `increment(): void`
   - Inside: `counter++`
3. Call `increment()` three times
4. Log `counter`
5. Test: Should print 3

---

#### Part B: Closure with String Accumulation
**Task:** Accumulate strings in outer variable

**Steps:**
1. Create `let message: string = ''` (outside function)
2. Create function `addWord(word: string): void`
   - Inside: `message += word + ' '`
3. Call:
   - `addWord('Hello')`
   - `addWord('from')`
   - `addWord('closure')`
4. Log `message`
5. Test: Should print "Hello from closure"

---

#### Part C: Closure in Callback (forEach Pattern)
**Task:** Closure inside array iteration

**Steps:**
1. Create `let total: number = 0` (outside)
2. Create array: `const numbers = [1, 2, 3, 4, 5]`
3. Use `forEach`: `numbers.forEach((num) => { ... })`
4. Inside forEach: `total += num`
5. After loop, log `total`
6. Test: Should print 15

---

#### Part D: Factory Function (Creates Closures)
**Task:** Function that returns function with closure

**Steps:**
1. Create function `makeCounter(): () => number`
2. Inside, declare `let count: number = 0`
3. Return arrow function: `() => { count++; return count; }`
4. In main: `const counter1 = makeCounter()`
5. Call `counter1()` three times, log each result
6. Create `const counter2 = makeCounter()`
7. Call `counter2()` once, log result
8. Test: 
   - counter1 logs: 1, 2, 3
   - counter2 logs: 1 (separate closure)

---

#### Part E: Closure with Object (Like Stream Chunk Accumulation)
**Task:** Accumulate object properties across calls

**Steps:**
1. Create interface: `RequestLog { method: string, path: string, timestamp: string }`
2. Create `let logs: RequestLog[] = []` (outside)
3. Create function `logRequest(method: string, path: string): void`
   - Inside: push object to logs with current timestamp
4. Call:
   - `logRequest('GET', '/users')`
   - `logRequest('POST', '/users')`
   - `logRequest('GET', '/posts')`
5. Log `logs.length` and first log's method
6. Test: Should print 3 logs, first is 'GET'

---

### Expected Behavior
```
Drill 3 Output:
Counter: 3
Message: Hello from closure
Total: 15
Counter 1: 1, 2, 3
Counter 2: 1
Logs: 3 total, first is GET
```

### Key Concepts
- Outer variables persist across function calls
- Each closure has its own variable instance
- Callbacks capture outer scope
- This is how streams accumulate data across events

---

## DRILL 4: Streams & File I/O with fs/promises

**Goal:** Read and write files asynchronously. Understand streams fire events.

**Why it matters:** Echo server logs requests. You need `fs/promises` for non-blocking writes.

### Drill Structure

#### Part A: Write File with fs/promises
**Task:** Async file write

**Steps:**
1. Import `fs from 'node:fs/promises'`
2. Create function `writeMessage(filename: string, message: string): Promise<void>`
3. Inside: Use `fs.writeFile(filename, message)`
4. In main, `await writeMessage('data/output.txt', 'Hello File')`
5. Log "File written"
6. Test: File created with content

---

#### Part B: Read File with fs/promises
**Task:** Async file read

**Steps:**
1. Create function `readMessage(filename: string): Promise<string>`
2. Inside: Use `fs.readFile(filename, 'utf-8')`
3. Return the content
4. In main, `const content = await readMessage('data/output.txt')`
5. Log content
6. Test: Should print file content

---

#### Part C: Append to File (Like Logging)
**Task:** Add content without overwriting

**Steps:**
1. Create function `logLine(filename: string, line: string): Promise<void>`
2. Inside: Use `fs.appendFile(filename, line + '\n')`
3. In main, call three times:
   - `logLine('data/log.txt', 'First entry')`
   - `logLine('data/log.txt', 'Second entry')`
   - `logLine('data/log.txt', 'Third entry')`
4. Read file and log content
5. Test: File contains all three lines

---

#### Part D: Stream - Reading Large File
**Task:** Read file with createReadStream (event-based)

**Steps:**
1. Create `data/large.txt` with several lines of text
2. Import `createReadStream` from `'node:fs'`
3. Create stream: `const stream = fs.createReadStream('data/large.txt', { encoding: 'utf-8' })`
4. Listen to 'data' event: accumulate chunks in outer variable
5. Listen to 'end' event: log total length
6. Listen to 'error' event: log error
7. Test: Should accumulate all chunks

---

#### Part E: JSON File Logging (Echo Server Pattern)
**Task:** Append JSON logs like your echo server

**Steps:**
1. Create function `logRequest(method: string, path: string): Promise<void>`
2. Create object: `{ timestamp: new Date().toISOString(), method, path }`
3. Stringify to JSON
4. Append to `data/requests.json` with newline
5. In main, call multiple times:
   - `logRequest('GET', '/api/users')`
   - `logRequest('POST', '/api/users')`
6. Read and log file content
7. Test: File contains newline-delimited JSON

---

### Expected Behavior
```
Drill 4 Output:
File written
Hello File
First entry
Second entry
Third entry
[all chunks accumulated]
[JSON logs written and read back]
```

### Key Concepts
- `fs/promises` = async file operations (no callbacks)
- `fs.writeFile()` = create/overwrite
- `fs.appendFile()` = add to existing
- Streams fire 'data', 'end', 'error' events
- Use closures to accumulate stream chunks

---

## DRILL 5: Combined (Promise + Events + Closures + Streams)

**Goal:** Put it all together. This is closer to echo-server structure.

**Why it matters:** Real Node.js code combines all patterns.

### Drill Structure

#### Part A: Promise-Based File Logger
**Task:** Function that returns promise, logs data internally

**Steps:**
1. Create function `saveData(data: any): Promise<void>`
2. Inside:
   - Return new Promise
   - Create JSON string
   - Use `fs.promises.appendFile()` to log
   - Resolve on success, reject on error
3. In main:
   - `await saveData({ name: 'Alice', age: 25 })`
   - `await saveData({ name: 'Bob', age: 30 })`
4. Read file and log
5. Test: Both objects logged

---

#### Part B: Event Listener with State Accumulation
**Task:** Emitter that accumulates across events

**Steps:**
1. Create `let total: number = 0` (outer)
2. Create EventEmitter: `const calculator = new EventEmitter()`
3. Register listener: `calculator.on('number', (n: number) => { total += n })`
4. Emit multiple times:
   - `calculator.emit('number', 5)`
   - `calculator.emit('number', 10)`
   - `calculator.emit('number', 15)`
5. Log final `total`
6. Test: Should print 30

---

#### Part C: Stream with Promise Wrapper
**Task:** Read file stream, resolve promise when done

**Steps:**
1. Create function `readFileStream(filename: string): Promise<string>`
2. Inside:
   - Return new Promise
   - Create stream
   - Register listeners for 'data', 'end', 'error'
   - Accumulate chunks in outer variable
   - Resolve with complete content on 'end'
3. In main: `const content = await readFileStream('data/sample.txt')`
4. Log content length
5. Test: Prints file content

---

#### Part D: Request Logger (Echo Server Precursor)
**Task:** Log incoming "requests" with timestamp

**Steps:**
1. Create interface: `Request { method: string, path: string, body?: any }`
2. Create `let logs: any[] = []` (outer)
3. Create EventEmitter: `const server = new EventEmitter()`
4. Register listener: `server.on('request', (req: Request) => { ... })`
   - Inside listener: 
     - Create log object with request + timestamp
     - Append to logs array (closure)
5. Emit multiple "requests":
   - `server.emit('request', { method: 'GET', path: '/api/users' })`
   - `server.emit('request', { method: 'POST', path: '/api/users', body: {...} })`
6. Log the accumulated logs
7. Test: Should have 2 logs with timestamps

---

#### Part E: Async Request Logger (Final Pattern)
**Task:** Combine events + promises + file I/O

**Steps:**
1. Create EventEmitter: `const logger = new EventEmitter()`
2. Create async function `saveRequestLog(req: any): Promise<void>`
   - Inside: append to file using `fs.promises.appendFile()`
3. Register listener: `logger.on('request', async (req: any) => { ... })`
   - Inside listener: `await saveRequestLog(req)`
4. Emit multiple requests:
   - `await logger.emit('request', {...})`
   - (Note: You may need to wait between emissions)
5. Read log file and verify
6. Test: File contains logged requests

---

### Expected Behavior
```
Drill 5 Output:
Data saved
Total: 30
File content: [all lines]
Logs accumulated: 2 entries with timestamps
Request logger: file written with async handlers
```

### Key Concepts
- Promises wrap async operations
- Events trigger listeners
- Closures accumulate state
- Streams and promises work together
- This pattern = foundation for echo-server

---

## Progression Path

**Day 1:**
- Setup (15 min)
- Drill 1 (20 min)
- Drill 2 (20 min)

**Day 2:**
- Drill 3 (20 min)
- Drill 4 (25 min)

**Day 3:**
- Drill 5 (30 min)
- Review: Run all drills, note what clicked

**Then:** Echo Server will be straightforward

---

## Testing & Verification

After each drill:
```bash
pnpm drill:N
```

Verify:
- No TypeScript errors
- Output matches expected behavior
- Understand WHY each line runs

---

## What NOT to Do

❌ Copy code from ChatGPT
❌ Skip to echo-server before Drill 5
❌ Memorize—focus on understanding
❌ Rush through to "finish"

---

## What TO Do

✅ Implement from outline first
✅ Use TypeScript strictly
✅ Test after each step
✅ Delete and rewrite each drill once
✅ Ask questions if stuck >15 min

---

## After These Drills

You're ready for:
1. **Echo Server** (Stage 1: HTTP only)
2. **Express basics** (routing, middleware)
3. **Real projects** (confident, not copying)

All three use these 5 patterns. Master them first.