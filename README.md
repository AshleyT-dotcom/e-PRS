# e-PRS (Employee Performance Reward System)

Frontend application for the Office of Human Resource Management (OHRM) at MSU Naawan.

## Deployment
- Live site: https://e-prs-ruby.vercel.app
- Hosted on Vercel. Every merge to `main` deploys automatically.
- CI: GitHub Actions installs, lints, and builds the project on every push and pull request.

### Run locally
1. Install Node.js 22.
2. Run: npm ci
3. Run: npm run dev
4. Open the local link shown in the terminal.

## Run with Docker
1. Install Docker Desktop and make sure it is running.
2. Run: docker compose up --build -d
3. Open: http://localhost:8080
4. Stop: docker compose down