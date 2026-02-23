# TaxAgent.US

# Start development server
dev:
    npm run dev

# Build static site
build:
    npm run build

# Serve the static export locally
serve:
    npx serve out -l 3000

# Lint the codebase
lint:
    npm run lint

# Clean build artifacts
clean:
    rm -rf .next out

# Rebuild from scratch
rebuild: clean build

# Install dependencies
install:
    npm install

# Check TypeScript types without emitting
typecheck:
    npx tsc --noEmit
