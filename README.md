# Multi-Tenant SaaS API (Complete & Senior Grade)

## Tech Stack
Node.js, TypeScript, Express, PostgreSQL, JWT

## Architecture
Layered architecture: routes → controllers → services → database.

## Multi-Tenancy
All data is scoped using org_id.
JWT embeds orgId and role.
No cross-tenant access is possible.

## RBAC
Roles: Owner, Admin, Member
Permissions enforced at route level.

## Endpoints
POST /auth/login  
POST /orgs  
GET /orgs/:id  
POST /projects  
GET /projects?limit=&page=  
DELETE /projects/:id  

## Transactions
Critical write operations use explicit DB transactions.

## Pagination
List endpoints support limit & page parameters.

## SQL Exercise
Implemented in sql/sql_exercise.sql.
Tenant-safe aggregation query.

## Testing
Jest + Supertest configured for integration tests.

## Setup
1. Create PostgreSQL database
2. Run sql/schema.sql
3. Copy .env.example → .env
4. npm install
5. npm run dev

## Improvements
- Refresh tokens
- Rate limiting
- Validation layer (Zod)
- Audit logging
