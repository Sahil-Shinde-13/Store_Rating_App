⭐ FullStack Store Rating Platform

A web application that allows users to register, log in, and submit ratings for stores.
The platform supports three roles: System Administrator, Normal User, and Store Owner.

##Tech Stack

>Backend: Express.js + Sequelize ORM
>Database: MySQL
>Frontend: React.js (Vite) + Tailwind CSS
>Authentication: JWT


⚙️ Installation & Setup
1> Clone the repo:
git clone <url>
cd Fullstack Assignment

2> Backend setup:
cd backend
npm i
*Configure .env:
PORT=5000
DB_HOST=localhost
DB_NAME=store_ratings_db
DB_USER=appuser
DB_PASS=StrongPass123!
JWT_SECRET=verysecretkey
JWT_EXPIRES_IN=7d

3> Database setup: 
Login to MySQL and run:
CREATE DATABASE fullstack_app;
CREATE USER 'appuser'@'localhost' IDENTIFIED BY 'yourpassword';
GRANT ALL PRIVILEGES ON fullstack_app.* TO 'appuser'@'localhost';
FLUSH PRIVILEGES;

4> Start Backend:
npm start

5> Frontend Setup:
cd frontend
npm install
npm run dev