## Backend Setup
cd backend
bundle install
rails db:create db:migrate
rails s -p 3001

## Frontend Setup
cd frontend
npm install
npm start

Frontend is configured to fetch APIs from http://localhost:3001.
