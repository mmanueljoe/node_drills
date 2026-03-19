#!/bin/bash
# NODE DRILLS - QUICK START

# ============================================================================
# SETUP (Run once)
# ============================================================================

mkdir node-drills && cd node-drills

# Copy files from templates:
# - package.json (from drills-package.json template)
# - tsconfig.json (from drills-tsconfig.json template)

pnpm init

pnpm add -D typescript @types/node tsx

# Create directories
mkdir src data

# Copy sample.txt to data/sample.txt
# Create src/drill-1-promises.ts through src/drill-5-combined.ts

# ============================================================================
# RUNNING DRILLS
# ============================================================================

# Install dependencies
pnpm install

# Run individual drills
pnpm drill:1      # Promises
pnpm drill:2      # Events
pnpm drill:3      # Closures
pnpm drill:4      # Streams
pnpm drill:5      # Combined

# Run all drills in sequence
pnpm all

# ============================================================================
# PROJECT STRUCTURE (After Setup)
# ============================================================================

# node-drills/
# ├── src/
# │   ├── drill-1-promises.ts
# │   ├── drill-2-events.ts
# │   ├── drill-3-closures.ts
# │   ├── drill-4-streams.ts
# │   └── drill-5-combined.ts
# ├── data/
# │   ├── sample.txt
# │   └── (log files created at runtime)
# ├── dist/
# │   └── (compiled .js files)
# ├── node_modules/
# ├── package.json
# ├── tsconfig.json
# └── pnpm-lock.yaml

# ============================================================================
# WHAT TO DO NOW
# ============================================================================

# 1. Create node-drills/ directory
# 2. Copy package.json and tsconfig.json templates
# 3. Run: pnpm install
# 4. Create src/ and data/ directories
# 5. Copy sample.txt to data/
# 6. Create src/drill-1-promises.ts using drill-1-promises.outline
# 7. Run: pnpm drill:1
# 8. Repeat for drills 2-5

# ============================================================================
# DEBUGGING
# ============================================================================

# If TypeScript errors:
pnpm build      # Check for compilation errors

# If import errors:
pnpm install    # Reinstall dependencies

# If file not found errors:
ls -la data/    # Verify files exist in data/

# Clear TypeScript cache
rm -rf dist/
pnpm build

# ============================================================================
# PROGRESSION
# ============================================================================

# Day 1 (45 min):
#   - Setup (15 min)
#   - Drill 1 (15 min)
#   - Drill 2 (15 min)

# Day 2 (50 min):
#   - Drill 3 (20 min)
#   - Drill 4 (30 min)

# Day 3 (30 min):
#   - Drill 5 (30 min)

# ============================================================================
# VERIFICATION CHECKLIST
# ============================================================================

# After each drill, verify:
# ✓ No TypeScript errors (pnpm build should succeed)
# ✓ Output matches expected behavior
# ✓ Understand WHY each line runs
# ✓ Can explain to someone else

# ============================================================================
# AFTER DRILLS
# ============================================================================

# You're ready for:
# 1. Echo Server (Stage 1: HTTP only, no logging)
# 2. Echo Server (Stage 2: Add fs/promises logging)
# 3. Echo Server (Stage 3: Error handling)
# 4. Express basics
# 5. Real Node.js projects

# ============================================================================
# KEY REMINDERS
# ============================================================================

# Drill = Learn ONE concept
# Outline = Blueprint, not complete code
# Implement = Write code from scratch
# Test = Run pnpm drill:N
# Verify = Check output matches expected

# DON'T:
# - Copy code from elsewhere
# - Skip drills
# - Rush through (understanding > speed)
# - Debug with ChatGPT (use console.log)

# DO:
# - Type code yourself
# - Use TypeScript strict mode
# - Ask "why does this work?"
# - Delete and rewrite if stuck

# ============================================================================