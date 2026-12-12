# Home4D Backend
Fastify + TypeScript + PostgreSQL + Zod

```bash
npm install
cp .env.example .env
# start postgres, then:
npm run migrate
npm run seed
npm run dev
```
API: http://localhost:4000/health
Auth: POST /auth/register, POST /auth/login -> JWT Bearer
