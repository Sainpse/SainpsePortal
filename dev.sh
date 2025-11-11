#!/bin/bash

# Load nvm and use the latest Node.js version
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

# Add Bun to PATH
export PATH="$HOME/.bun/bin:$PATH"

# Start development server
bun run dev