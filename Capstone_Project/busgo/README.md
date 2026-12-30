# BusGo (React + Spring Boot + SQL)
Needs Java 17+, Maven, Node 18+.

1. Backend:  cd backend  &&  mvn spring-boot:run
2. Frontend: cd frontend &&  npm install  &&  npm run dev
3. User page:  http://localhost:5173/
   Admin page: http://localhost:5173/admin.html  (same admin login as your HTML file)

Database: H2 file (backend/data) by default, no install needed.
MySQL: set DB_PASSWORD, then  mvn spring-boot:run -Dspring-boot.run.profiles=mysql

Note: local demo only. The API has no server-side login, so do not put it online as it is.
