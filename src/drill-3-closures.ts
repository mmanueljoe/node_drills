// Drill 3: Closures & State Accumulation
// Goal: Understand outer variables and closures

// ============================================================================
// PART A: Basic Closure (Outer Variable)
// ============================================================================

function partA(): void {
  let counter: number = 0;


  // Create increment function that does counter++
  function increment(): void {
    counter++;
  }

  // Call increment() 3 times
  increment();
  increment();
  increment();


  // Log counter
  console.log(counter);
  // Expected: 3
}

// ============================================================================
// PART B: Closure with String Accumulation
// ============================================================================

function partB(): void {
  let message: string = ''

  // addWord function with parameter word: string
  function addWord(word: string): void {
    message += word + ' ';
  }

  // Call addWord 3 times with: 'Hello', 'from', 'closure'
  addWord('Hello');
  addWord('from');
  addWord('closure');


  // Log message
  console.log(message);
  // Expected: "Hello from closure "
}

// ============================================================================
// PART C: Closure in forEach Callback
// ============================================================================

function partC(): void {

  let total: number = 0

  // create an array of numbers
  const numbers: number[] = [1, 2, 3, 4, 5]

  // forEach to add each number to total
  numbers.forEach((num) => {
    total += num
  })

  // Log total
  console.log(total);
  // Expected: 15
}

// ============================================================================
// PART D: Factory Function (Creates Closures)
// ============================================================================

// Create makeCounter function that returns a function
function makeCounter(): () => number {
  let count: number = 0

  return () => {
    count++;
    return count;
  }
}

function partD(): void {

  const counter1 = makeCounter()
  // Call counter1() 3 times, log each result (should be 1, 2, 3)
  console.log('Counter 1:', counter1(), counter1(), counter1())


  const counter2 = makeCounter()

  // Call counter2() once, log (should be 1, separate closure)
  console.log('Counter 2:', counter2())

  // Expected:
  // Counter 1: 1, 2, 3
  // Counter 2: 1
}

// ============================================================================
// PART E: Closure with Object Array (Request Logging Pattern)
// ============================================================================

interface RequestLog {
  method: string
  path: string
  timestamp: string
}

function partE(): void {

  let logs: RequestLog[] = []

  // Create function logRequest(method: string, path: string): void
  // Inside:
  //   - Create log object: { method, path, timestamp: new Date().toISOString() }
  //   - Push to logs array
  function logRequest(method: string, path: string): void {
    const logObject: RequestLog = {
      method,
      path,
      timestamp: new Date().toISOString()
    }
    
    logs.push(logObject);
  }

  // Call logRequest 3 times:
  logRequest('GET', '/users')

  logRequest('POST', '/users')

  logRequest('DELETE', '/users/1')

  // Log logs.length and logs[0].method
  // Expected:
  console.log(`Logs length: ${logs.length}`); // 3
  console.log(`First log method: ${logs[0].method}`) // GET
}

// ============================================================================
// MAIN FUNCTION
// ============================================================================

function main(): void {
  console.log("=== Drill 3: Closures ===\n")

 
  partA()
  console.log()

  partB()
  console.log()

  partC()
  console.log()

  partD()
  console.log()

  partE()
  console.log()

  console.log("\nDrill 3 complete!")
}

main()