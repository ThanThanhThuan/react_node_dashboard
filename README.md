# CRM Dash Board
The front end (React + Vite) is forked from https://github.com/DashboardPack/architectui-react-theme-free. Many thanks to the author.

The back end for CMR Dashboard:
1. Technology Stack

    Runtime Environment: Node.js

    Web Framework: Express.js

    Database: PostgreSQL

    Database Driver: pg (node-postgres)

    Middleware: cors (to allow requests from your React frontend)

2. Database Schema (PostgreSQL)

We organized the data into 5 relational tables to keep the structure clean and scalable:
Table Name	Description	Used For

kpi_stats	Stores single-value metrics.	Top row cards (Total Orders, Clients, Followers, Products).

chart_data	Stores time-series data points (uv, pv, amt).	All charts (Sales Report, Bandwidth, Messages). Differentiated by a chart_name column.

authors	Stores user profiles with avatar/icon references.	"Top Authors" and "Last Month Highlights" lists in the Sales Report tab.

progress_bars	Stores label, percentage value, and color.	The progress bars inside the "Bandwidth Reports" tabs.

active_users	Stores user details and sales arrays.	The main "Active Users" table at the bottom (includes Sparkline data arrays).

3. API Endpoints

The backend exposes 7 RESTful GET endpoints running on http://localhost:5000:

    GET /api/crm/kpi etc.

4. Key Logic & Features

    Connection Pooling: We used const pool = new Pool({...}). This allows the application to handle multiple concurrent database requests efficiently without opening/closing a connection for every single query.

    Data Transformation: The backend formats the raw SQL rows into the specific JSON structure required by Recharts (React charting library) and React-Sparklines.

        Example: Mapping SQL columns label, uv, pv to the object structure { name: "Page A", uv: 4000, pv: 2400 }.

    Frontend-Ready: The API response keys match exactly what your React state expects, minimizing the need for complex logic in Variation1.jsx.

5. How to Run
Backend:
    Database: Ensure PostgreSQL service is running.
    cd architectui-crm-backend
    node index.js
Frontend:
    cd architectui-react-theme-free
    npm start

<img width="1875" height="1078" alt="image" src="https://github.com/user-attachments/assets/6ac5828c-9acf-440f-9c15-38a1a85b94cf" />


  
