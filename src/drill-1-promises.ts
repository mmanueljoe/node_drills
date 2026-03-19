// Drill 1: Manual Promise Construction
// Goal: Understand resolve/reject pattern

// ============================================================================
// PART A: Resolve Immediately
// ============================================================================

// Should return a promise that resolves immediately with a string
function simplePromise(): Promise<string> {
  return Promise.resolve("Hello from promise")
} 

// ============================================================================
// PART B: Resolve After Delay
// ============================================================================

// Parameters: ms (number)
// Should resolve after 'ms' milliseconds with a string message
// Hint: Use setTimeout inside the promise
function delayedPromise(ms: number): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Hello from delayed promise"), ms)
  })
}

// ============================================================================
// PART C: Reject on Condition
// ============================================================================

// Should randomly resolve OR reject based on Math.random()
function failingPromise(): Promise<string> {
  return new Promise((resolve, reject) => {

    if(Math.random() > 0.5){
        resolve('Success')
    }else {
        reject(new Error('Failed randomly'))
    }
  })
}

// ============================================================================
// PART D: Resolve with Complex Data
// ============================================================================

interface User {
  id: number
  name: string
  email: string
}

// Parameters: id (number)
// Should return a Promise<User> that resolves after 500ms
// Create a user object and resolve with it
function fetchUser(id: number): Promise<User> {
  return new Promise((resolve) => {
      
      const userObject: User = {
          id,
          name: 'Emmanuel Joe Letsu',
          email: 'emmanuelletsu18@gmail.com'
        }

        setTimeout(() => resolve(userObject), 500);
    })
}

// ============================================================================
// PART E: Promise Chaining (Optional)
// ============================================================================

// Returns Promise<string> that resolves with "Step 1 done" after 300ms
function step1(): Promise<string> {
  return Promise.resolve('Step 1 done');
}

// Parameters: input (string)
// Returns Promise<string> that resolves with "Step 2 done, received: " + input after 200ms
function step2(input: string): Promise<string> {
  return new Promise((resolve) => {
     setTimeout(() => resolve(`Step 2 done, received: ${input}`))
  });
}

// ============================================================================
// MAIN FUNCTION
// ============================================================================

async function main(): Promise<void> {
  console.log("=== Drill 1: Promises ===\n")

  // Part A - Resolve immediately
  const resultA = await simplePromise()
  console.log("Part A:", resultA)

  // Part B - Resolve after delay
  const resultB = await delayedPromise(2000)
  console.log("Part B:", resultB)

  // Part C - Random success/failure (call 3-5 times)
  for (let i = 0; i < 3; i++) {
    try {
      const resultC = await failingPromise()
      console.log("Part C attempt", i + 1, ":", resultC)
    } catch (error) {
      if (error instanceof Error) {
        console.log("Part C attempt", i + 1, ": ERROR -", error.message)
      }
    }
  }

  // Part D - Fetch users
  const user1 = await fetchUser(1)
  console.log("Part D user 1:", user1.name, user1.email)
  const user2 = await fetchUser(2)
  console.log("Part D user 2:", user2.name, user2.email)

  // Part E - Promise chaining
  const step1Result = await step1()
  console.log("Part E step 1:", step1Result)
  const step2Result = await step2(step1Result)
  console.log("Part E step 2:", step2Result)

  console.log("\nDrill 1 complete!")
}

// Run the drill
await main()

export {
    simplePromise,
    delayedPromise,
    failingPromise,
    fetchUser,
    step1,
    step2
}