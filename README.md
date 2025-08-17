# Movie App

A full-stack movie web application built with React (frontend) and Spring Boot (backend, Java + MongoDB).

## Features
- Browse a list of movies with posters and details
- Watch movie trailers via YouTube integration
- Add and view reviews for movies
- Responsive UI with carousel and modern design

## Tech Stack
- **Frontend:** React, React Router, Material-UI, Bootstrap
- **Backend:** Spring Boot, Java, MongoDB

## Project Structure
```
Movie/
├── movie-gold-v1/         # React frontend
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── ...
└── web/                  # Spring Boot backend
    ├── src/
    ├── pom.xml
    └── ...
```

## Getting Started

### Prerequisites
- Node.js & npm
- Java 17+
- MongoDB (local or Atlas)

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd Movie
```

### 2. Setup the Backend (Spring Boot)
1. Go to the backend directory:
   ```bash
   cd web
   ```
2. Configure your MongoDB credentials in `src/main/resources/application.properties` or via environment variables.
3. Start the backend server:
   ```bash
   mvn spring-boot:run
   ```
   The backend will run on `http://localhost:8085` by default.

### 3. Setup the Frontend (React)
1. Open a new terminal and go to the frontend directory:
   ```bash
   cd movie-gold-v1
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the React app:
   ```bash
   npm start
   ```
   The frontend will run on `http://localhost:3000` (or `3001`).

## Usage
- Open the frontend in your browser.
- Browse movies, play trailers, and add reviews.

## Customization
- Add your own movies to the MongoDB collection.
- Update UI components in `movie-gold-v1/src/components/`.
- Extend backend APIs in `web/src/main/java/learn/web/`.

## License
This project is for learning purposes.
