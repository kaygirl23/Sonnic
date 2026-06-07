# Getting Started with Sonnic

Welcome to Sonnic! This guide will help you get up and running with the no-code app builder.

## Prerequisites

- Node.js 16 or higher
- PostgreSQL 12 or higher
- Docker & Docker Compose (optional, for containerized setup)

## Installation

### Option 1: Local Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/kaygirl23/Sonnic.git
   cd Sonnic
   ```

2. **Install dependencies**
   ```bash
   npm install
   cd frontend && npm install
   cd ../backend && npm install
   cd ..
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

4. **Configure database**
   - Create a PostgreSQL database
   - Update `.env` with your database credentials

5. **Run the application**
   ```bash
   npm run dev
   ```

   This will start both frontend and backend servers:
   - Frontend: http://localhost:3000
   - Backend: http://localhost:5000

### Option 2: Docker Setup

1. **Build and run with Docker Compose**
   ```bash
   docker-compose up --build
   ```

2. **Access the application**
   - Frontend: http://localhost:3000
   - Backend: http://localhost:5000

## Creating Your First Project

1. **Log in or sign up** at http://localhost:3000
2. **Click "New Project"** on the dashboard
3. **Name your project** and add a description
4. **Start building** by dragging components onto the canvas
5. **Configure components** using the properties panel
6. **Deploy** your app with one click

## Key Features

### Drag-and-Drop Builder
- Intuitive visual interface
- Pre-built component library
- Real-time preview

### Components Available
- Button
- Text
- Image
- Container
- Grid
- List
- And more...

### Integrations
- Stripe for payments
- Firebase for backend
- AWS for cloud services
- SendGrid for emails
- Twilio for SMS/Voice
- GitHub for version control

### Deployment
- One-click deployment
- Automatic scaling
- Custom domains
- SSL certificates

## Project Structure

```
Sonnic/
├── frontend/           # React application
├── backend/           # Express API server
├── components/        # Component library definitions
├── integrations/      # Service integrations
├── docker/           # Docker configurations
├── docs/             # Documentation
└── README.md
```

## Next Steps

- [Read the API Documentation](./API.md)
- [Explore Components](./COMPONENTS.md)
- [Set Up Integrations](./INTEGRATIONS.md)
- [Deploy Your App](./DEPLOYMENT.md)

## Troubleshooting

### Port Already in Use
If port 3000 or 5000 is already in use:
```bash
# Change the port in .env file
BACKEND_PORT=5001
REACT_APP_PORT=3001
```

### Database Connection Issues
- Verify PostgreSQL is running
- Check database credentials in `.env`
- Run migrations: `npm run migrate`

### Build Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
npm run build
```

## Support

- 📧 Email: support@sonnic.dev
- 💬 Discord: [Join our community](https://discord.gg/sonnic)
- 📚 Docs: [docs.sonnic.dev](https://docs.sonnic.dev)

Happy building! 🚀
