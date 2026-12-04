# EventSphere – Event Management System

EventSphere is a full-stack event management application that allows users to discover events, search by title or category, and book events. Administrators can create and manage events through a dedicated dashboard.

The project also incorporates containerization, Kubernetes deployment configurations, and monitoring using Prometheus and Grafana.

## Features

### User Features
- User registration and login
- Secure password hashing using bcrypt
- JWT-based authentication
- Browse available events
- Search events by title and category
- Book events
- View personal booking history

### Admin Features
- Dedicated admin dashboard
- Create new events
- View available events
- Delete events
- Role-based access control

### Monitoring and Deployment
- Docker containerization
- Docker Compose for multi-container orchestration
- Kubernetes deployment configurations
- Horizontal Pod Autoscaler (HPA)
- Vertical Pod Autoscaler (VPA) configuration
- Prometheus metrics collection
- Grafana dashboards
- Node Exporter for system metrics

## Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React 19, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| API Communication | REST API, Axios |
| Containerization | Docker, Docker Compose |
| Orchestration | Kubernetes |
| Monitoring | Prometheus, Grafana, Node Exporter |

## Project Structure

```text
Event-Management/
│
├── backend/
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── Booking.js
│   │   ├── Event.js
│   │   └── User.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── bookings.js
│   │   └── events.js
│   ├── index.js
│   ├── package.json
│   ├── Dockerfile
│   └── .env.example
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── Dockerfile
│
├── k8s/
│   ├── backend.yaml
│   ├── frontend.yaml
│   ├── mongo.yaml
│   ├── backend-hpa.yaml
│   ├── backend-vpa.yaml
│   ├── prometheus.yaml
│   └── grafana.yaml
│
├── monitoring/
│   ├── prometheus.yml
│   └── grafana/
│       ├── dashboards/
│       └── provisioning/
│
├── docker-compose.yml
└── .gitignore
```

## Application Architecture

EventSphere follows a client-server architecture.

1. The React frontend provides separate interfaces for users and administrators.
2. The frontend communicates with the Express.js backend through REST APIs.
3. The backend handles authentication, event management, and booking operations.
4. MongoDB stores user, event, and booking information.
5. JWT authentication protects authorized routes and supports role-based access.
6. Docker packages the application services into containers.
7. Kubernetes manifests define application deployments, services, and autoscaling configurations.
8. Prometheus collects application and system metrics, which are visualized through Grafana.

## Getting Started

### Prerequisites

Install the following tools:

- Node.js and npm
- MongoDB
- Git
- Docker Desktop (for containerized execution)

### 1. Clone the Repository

```bash
git clone https://github.com/laxmi-bankadamani/Event-Management.git
cd Event-Management
```

### 2. Configure the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` directory using `.env.example` as a reference.

Configure the following variables:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/eventsphere
JWT_SECRET=your_secure_secret
```

Use your own secure JWT secret. Do not upload the `.env` file to GitHub.

### 3. Start the Backend

```bash
npm start
```

The backend runs at:

`http://localhost:5000`

### 4. Start the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

The Vite development server runs at:

`http://localhost:5173`

Make sure MongoDB and the backend are running before using the application.

## REST API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |

### Events

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/events` | Retrieve all events |
| POST | `/api/events` | Create an event (Admin) |
| DELETE | `/api/events/:id` | Delete an event (Admin) |

### Bookings

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/bookings` | Book an event |
| GET | `/api/bookings/my-bookings` | Retrieve personal bookings |

Protected endpoints require a valid JWT in the Authorization header.

## Docker Deployment

The project includes Dockerfiles for the frontend and backend, along with a Docker Compose configuration.

The Compose setup defines six services:

- Backend
- Frontend
- MongoDB
- Prometheus
- Grafana
- Node Exporter

Build and start the services:

```bash
docker compose up --build
```

Stop the services:

```bash
docker compose down
```

**Configuration note:** Before using Docker Compose for authentication, ensure the backend service receives a secure `JWT_SECRET` environment variable.

## Kubernetes Deployment

The `k8s/` directory contains Kubernetes manifests for:

- Backend deployment and service
- Frontend deployment and service
- MongoDB
- Prometheus
- Grafana
- Horizontal Pod Autoscaler
- Vertical Pod Autoscaler

The backend configuration uses a Kubernetes Secret named `backend-secret` for the JWT secret.

Create the secret before deploying the backend:

```bash
kubectl create secret generic backend-secret --from-literal=JWT_SECRET=your_secure_secret
```

Apply the deployment configurations:

```bash
kubectl apply -f k8s/
```

Ensure the required container images are built and available to your Kubernetes cluster before deploying.

## Monitoring

EventSphere integrates monitoring tools to observe application and system performance.

**Prometheus**
- Scrapes backend application metrics.
- Collects Node Exporter metrics.
- Uses a configured scrape interval of 5 seconds.

**Grafana**
- Connects to Prometheus as a data source.
- Provides dashboards for monitoring metrics.

**Node Exporter**
- Exposes system-level metrics for Prometheus collection.

The backend exposes its Prometheus metrics at:

`http://localhost:5000/metrics`

## Future Enhancements

- Event editing functionality
- Email notifications for bookings
- Event cancellation functionality
- Improved security and input validation
- Enhanced monitoring dashboards

## Author

**Laxmi Bankadamani**

GitHub: [laxmi-bankadamani](https://github.com/laxmi-bankadamani)
