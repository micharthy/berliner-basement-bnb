# Berliner Basement BNB

Berliner Basement BNB is a web application that allows users to find and list basement spaces for rent in Berlin. This project is being developed using [Lovable](https://lovable.dev) and the Gemini CLI.

## Project Structure

The project is a monorepo with a React frontend and a Node.js backend.

- `frontend`: A React application built with Vite, TypeScript, and shadcn-ui.
- `backend`: A Node.js application built with Express and PostgreSQL.

## Getting Started

To get started with this project, you will need to have Docker and Docker Compose installed.

1. Clone the repository:

   ```sh
   git clone <YOUR_GIT_URL>
   ```

2. Navigate to the project directory:

   ```sh
   cd berliner-basement-bnb
   ```

3. Start the development servers:

   ```sh
   docker-compose up -d --build
   ```

This will start the frontend and backend servers, as well as a PostgreSQL database. The frontend will be available at `http://localhost:3001`, and the backend will be available at `http://localhost:3000`.

## Technologies Used

- **Frontend**:
  - React
  - Vite
  - TypeScript
  - shadcn-ui
  - Tailwind CSS
- **Backend**:
  - Node.js
  - Express
  - PostgreSQL
- **Development**:
  - Docker
  - Lovable
  - Gemini CLI

## Contributing

Contributions are welcome! Please feel free to open an issue or submit a pull request.