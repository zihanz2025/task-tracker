## Features & Progress
⬜ Pending → ⚡ In Progress → ✅ Done

commands:<br>
npm run dev<br>
node server.js<br>
psql -h localhost -U tracker_user -d tasktracker -p 5433

### 1. User Authentication
| Feature / Sub-task                       | Status     | Completion Date |
|-----------------------------------------|------------|-----------------|
| User signup/login                        | ⬜ Pending |                 |
| - Validate email format                  | ⬜ Pending |                 |
| - Password hashing                       | ⬜ Pending |                 |
| - JWT token generation                   | ⬜ Pending |                 |
| - Password rules                         | ⬜ Pending |                 |
| - Create `Users` table in database       | ⬜ Pending |                 |
| OAuth login (Google/GitHub)              | ⬜ Pending |                 |

### 2. Task Management
| Feature / Sub-task                       | Status     | Completion Date |
|----------------------------------------- |------------|-----------------|
| Create, edit, delete tasks               | ⬜ Pending |                 |
| - Create `Tasks` table in database       | ⬜ Pending |                 |
| Create, edit, delete tags                | ⬜ Pending |                 |
| - Create `Tags` table in database        | ⬜ Pending |                 |
| Assign categories/tags                   | ⬜ Pending |                 |
| Mark tasks as complete                   | ⬜ Pending |                 | 
| Display task list per user               | ⬜ Pending |                 |
| Search/filter tasks by category/deadline | ⬜ Pending |                 |

### 3. Daily Schedule / Time Tracking
| Feature / Sub-task                       | Status     | Completion Date |
|-----------------------------------------|------------|-----------------|
| Drag-and-drop tasks into time slots      | ⬜ Pending |                 |
| Manual start/stop timer for tasks        | ⬜ Pending |                 |
| - Create `TimeLogs` table in database    | ⬜ Pending |                 |
| Store time logs in database              | ⬜ Pending |                 |
| Display calendar view                    | ⬜ Pending |                 |

### 4. Analytics & Reporting
| Feature / Sub-task                       | Status     | Completion Date |
|----------------------------------------- |------------|-----------------|
| Weekly/monthly charts                    | ⬜ Pending |                 |
| Time spent per category                  | ⬜ Pending |                 |
| Task completion statistics               | ⬜ Pending |                 |
| - Write queries to aggregate data        | ⬜ Pending |                 |

### 5. Frontend & Backend Integration
| Feature / Sub-task                       | Status     | Completion Date |
|-----------------------------------------|------------|-----------------|
| Connect React frontend to Express API    | ⬜ Pending |                 |
| Secure API routes with JWT auth          | ⬜ Pending |                 |
| - Implement CRUD API endpoints.          | ⬜ Pending |                 |
| Responsive UI for desktop & mobile       | ⬜ Pending |                 |
| Form validation on frontend              | ⬜ Pending |                 |
| Error handling / notifications           | ⬜ Pending |                 |

### 6. Deployment & CI/CD
| Feature / Sub-task                       | Status     | Completion Date |
|----------------------------------------- |------------|-----------------|
| Backend: Docker + AWS EC2                | ⬜ Pending |                 |
| Frontend: AWS S3 + CloudFront            | ⬜ Pending |                 |
| CI/CD pipeline setup (GitHub Actions)    | ⬜ Pending |                 |
| Monitoring/logging setup                 | ⬜ Pending |                 |
| Environment variables configuration      | ⬜ Pending |                 |
| Database deployment (AWS RDS or similar) | ⬜ Pending |                 |
