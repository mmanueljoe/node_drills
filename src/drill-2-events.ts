// Drill 2: EventEmitter & Event Listeners
// Goal: Master .on(), .once(), .emit() patterns

import { EventEmitter } from 'node:events'

// ============================================================================
// PART A: Basic EventEmitter
// ============================================================================

function partA(): void {
  // Creates new EventEmitter
  const emitter = new EventEmitter()

  // Register listener
  emitter.on('message', (data: string) => {
    console.log(`Received: ${data}`)
  })

  // Emit event
  emitter.emit('message', 'Hello World')
}

// ============================================================================
// PART B: Multiple Listeners (Same Event)
// ============================================================================

function partB(): void {
  const emitter = new EventEmitter()

  // Register first listener
  emitter.on('data', (val: string) => {
    console.log('Listener 1:', val)
  })

  // Register second listener
  emitter.on('data', (val: string) => {
    console.log('Listener 2:', val)
  })

  // Emit once
  emitter.emit('data', 'test')
}

// ============================================================================
// PART C: One-Time Listener (.once())
// ============================================================================

function partC(): void {
  // Create new EventEmitter
  const emitter = new EventEmitter()

  // Register with .once()
  emitter.once('greeting', (name: string) => {
    console.log(`Hello, ${name}`)
  })

  // Emit twice
  emitter.emit('greeting', 'Alice')
  emitter.emit('greeting', 'Bob')
  // Expected: Only "Hello, Alice" prints
}

// ============================================================================
// PART D: Accumulating Data from Events (Closure Pattern)
// ============================================================================



let chunks: string[] = [];

function partD(): void {
  const emitter = new EventEmitter()
  
  // Register listener to push chunks
  emitter.on('chunk', (data: string) => {
    chunks.push(data)
  });

  // Emit multiple chunks
  emitter.emit('chunk', 'Hello')
  emitter.emit('chunk', ' ')
  emitter.emit('chunk', 'World')

  // Log accumulated chunks
  console.log(chunks.join(''))
  // Expected: "Hello World"
}

// ============================================================================
// PART E: Removing Listeners (.off())
// ============================================================================

function partE(): void {
  // Create new EventEmitter
  const emitter = new EventEmitter()

  // Define named function (important for .off() to work)
  const myListener = (val: string) => {
    console.log('Listener fired:', val)
  }

  //Register listener
  emitter.on('test', myListener)

  // Emit
  emitter.emit('test', 'First')

  // Remove listener
  emitter.off('test', myListener)

  // Emit again
  emitter.emit('test', 'Second')
  // Expected: Only "First" prints
}

// ============================================================================
// MAIN FUNCTION
// ============================================================================

function main(): void {
  console.log("=== Drill 2: Events ===\n")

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

  console.log("\nDrill 2 complete!")
}

main()