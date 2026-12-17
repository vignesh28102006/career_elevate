🚀 CareerElevate
CareerElevate is an AI-powered career guidance web application that helps users discover personalized career pathways, explore job opportunities, and plan their educational journey.

🧰 Tech Stack
Frontend


React


TypeScript


Vite


Tailwind CSS


Wouter (routing)


Backend


Node.js


Express


TypeScript


Database


PostgreSQL (Neon)


Drizzle ORM


AI Integration


Google Gemini API (Generative AI)


Other


Mock Job Listings API (filterable by skills & experience, ready for real API integration)


Testing: Jest, React Testing Library



📁 Project Structure
CareerElevate/├── client/                # Frontend React app│   └── src/│       ├── pages/         # Main pages (home, job listings, assessment, etc.)│       ├── components/    # Reusable UI components│       └── lib/           # API utilities, hooks, helpers│├── server/                # Backend Express app│   ├── routes.ts          # API routes (auth, jobs, assessments)│   ├── services/          # Business logic (AI, jobs, etc.)│   └── storage.ts         # Database logic (Drizzle ORM)│├── shared/                # Shared types and schemas├── app.env                # Environment variables (not committed)└── README.md              # Project documentation

🧠 Core Features
🔐 Authentication


User registration, login, and logout


Session management with secure cookies


Password hashing for security


📊 Career Assessment


Multi-step form capturing:


Education


Interests


Skills


Goals




Data stored in the database


AI-generated recommendations based on responses


🤖 AI Recommendations


Backend sends structured user data to Gemini API


Returns personalized career pathways


Fallback system provides generic suggestions if AI is unavailable


🎓 Educational Pathways


Pre-seeded career and education pathways


Browse and explore via API


💼 Job Listings


Filter jobs by:


Skills


Experience level




Job cards include:


Title


Company


Location


Skills


Salary




Currently uses mock data (ready for real API integration)


💳 Payments (Optional / Future)


Scaffolded endpoints for premium features



⚙️ How It Works


User interacts with the frontend (React app)


Frontend sends API requests to the backend (Express server)


Backend:


Processes requests


Interacts with database


Calls Gemini API (if needed)




Backend returns responses (data/recommendations/errors)


Frontend updates UI dynamically



🛠️ Setup & Development
1. Clone the Repository
git clone https://github.com/Sankeerth9/career_elevate.gitcd career_elevate
2. Install Dependencies
npm install
3. Configure Environment Variables
Create an app.env file and add:


Database credentials


Gemini API key


4. Run the Development Server
npm run dev
5. Open in Browser
http://localhost:3000

📦 Future Enhancements


Integrate real job APIs (e.g., JSearch via RapidAPI)


Add advanced filters (location, salary, job type)


Improve AI prompts for deeper personalization


Build user dashboards & notifications


Introduce premium features



📄 License
This project is licensed under the MIT License.

If you want, I can also:


Make it more “GitHub flashy” (badges, screenshots, demo GIFs)


Add API documentation section


Or tailor it for a resume/project portfolio 🚀

### Job search configuration

Set the server environment variable `JOOBLE_API_KEY` to enable job search.
The endpoint returns a service-unavailable response until a key is configured.

### Local database and test setup

Set DATABASE_URL in the server environment or a local .env file before starting
the app. Production also requires a private SESSION_SECRET. The Gemini endpoint
uses GEMINI_API_KEY when configured.

Run npm test with DATABASE_URL_TEST pointed at a disposable
PostgreSQL database. The test suite deletes its test data, so use a separate
database from the application's DATABASE_URL.
