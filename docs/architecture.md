# Health Goals Microservice - MACH Architecture

This document explains how our Health Goals microservice follows the MACH (Microservices, API-first, Cloud-native, Headless) architecture principles.

## MACH Principles Implementation

### Microservices
- This service is focused on a single domain: Health Goals
- Runs independently without dependencies on other services
- Has its own database and business logic
- Can be deployed and scaled independently

### API-first
- All functionality is exposed through a REST API
- Well-defined endpoints with clear contracts
- Input validation using Joi schemas
- Consistent error handling and responses
- API documentation available through OpenAPI/Swagger

### Cloud-native
- Containerization-ready with Docker support
- Environment configuration through environment variables
- Stateless application design
- MongoDB for persistence (can be hosted on MongoDB Atlas)
- Easy horizontal scaling
- Health checks and monitoring ready

### Headless
- No UI components
- Pure REST API implementation
- Can be consumed by any client (web, mobile, IoT)
- Client agnostic

## API Endpoints

### POST /goals
Creates a new health goal
- Request body: `{ title, targetValue, unit, dueDate? }`
- Response: Created goal object

### GET /goals
Lists all health goals
- Response: Array of goal objects

### PUT /goals/:id
Updates an existing goal
- Request body: `{ title?, targetValue?, unit?, dueDate? }`
- Response: Updated goal object

### DELETE /goals/:id
Deletes a goal
- Response: 204 No Content

## Data Model

```typescript
interface HealthGoal {
  id: string;
  title: string;
  targetValue: number;
  unit: string;
  dueDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}
```

## Future Enhancements

1. Authentication and Authorization
2. Rate limiting
3. API versioning
4. Metrics and monitoring
5. Containerization with Docker
6. CI/CD pipeline
7. Cloud deployment scripts