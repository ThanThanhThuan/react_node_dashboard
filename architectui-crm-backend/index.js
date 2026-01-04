const express = require('express');
const cors = require('cors');
const { Pool } = require('pg'); // Import PostgreSQL client
const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// --- DATABASE CONNECTION ---
const pool = new Pool({
    user: 'postgres',        // REPLACE with your Postgres username
    host: 'localhost',       // REPLACE if your DB is elsewhere
    database: 'architectui_crm', // The database name you created
    password: 'test123',    // REPLACE with your Postgres password
    port: 5433,
});

// Helper function to map chart data keys from DB to Recharts format
const formatChartData = (rows) => {
    return rows.map(row => ({
        name: row.label,
        uv: row.uv,
        pv: row.pv,
        amt: row.amt
    }));
};

// --- API ROUTES (Now fetching from PostgreSQL) ---

// 1. KPI Cards
app.get('/api/crm/kpi', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM kpi_stats LIMIT 1');
        const row = result.rows[0];
        res.json({
            totalOrders: row.total_orders,
            clients: row.clients,
            followers: row.followers,
            productsSold: row.products_sold,
        });
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
});

// 2. Sales Report - Current Tab
app.get('/api/crm/sales-current', async (req, res) => {
    try {
        // Fetch chart data
        const chartRes = await pool.query("SELECT * FROM chart_data WHERE chart_name = 'sales_current'");
        // Fetch authors
        const authorsRes = await pool.query("SELECT * FROM authors WHERE group_name = 'top_authors'");

        res.json({
            totalLeads: 368, // You could calculate this from a leads table if you had one
            chartData: formatChartData(chartRes.rows),
            topAuthors: authorsRes.rows // The columns match the frontend expectation (name, subheading, etc)
        });
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
});

// 3. Sales Report - Last Tab
app.get('/api/crm/sales-last', async (req, res) => {
    try {
        // Reusing sales_current chart data for demo, or create 'sales_last' in DB
        const chartRes = await pool.query("SELECT * FROM chart_data WHERE chart_name = 'sales_current'");
        const highlightsRes = await pool.query("SELECT * FROM authors WHERE group_name = 'highlights'");

        res.json({
            salesTotal: 851,
            chartData: formatChartData(chartRes.rows),
            lastMonthHighlights: highlightsRes.rows
        });
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
});

// 4. Bandwidth Reports - Tab 1
app.get('/api/crm/bandwidth-tab1', async (req, res) => {
    try {
        const chartRes = await pool.query("SELECT * FROM chart_data WHERE chart_name = 'bandwidth_1'");
        const progressRes = await pool.query("SELECT * FROM progress_bars WHERE group_name = 'bandwidth_tab1'");

        res.json({
            chartData: formatChartData(chartRes.rows),
            progressBars: progressRes.rows
        });
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
});

// 5. Bandwidth Reports - Tab 2
app.get('/api/crm/bandwidth-tab2', async (req, res) => {
    try {
        const chartRes = await pool.query("SELECT * FROM chart_data WHERE chart_name = 'bandwidth_2'");
        const progressRes = await pool.query("SELECT * FROM progress_bars WHERE group_name = 'bandwidth_tab2'");

        res.json({
            chartData: formatChartData(chartRes.rows),
            progressBars: progressRes.rows
        });
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
});

// 6. Message Cards Data
app.get('/api/crm/messages', async (req, res) => {
    try {
        // Fetching different chart subsets for variation
        const chart1 = await pool.query("SELECT * FROM chart_data WHERE chart_name = 'bandwidth_1'");
        const chart2 = await pool.query("SELECT * FROM chart_data WHERE chart_name = 'bandwidth_2'");
        const chart3 = await pool.query("SELECT * FROM chart_data WHERE chart_name = 'sales_current'");

        res.json({
            received: { count: 348, chartData: formatChartData(chart1.rows) },
            sent: { count: 425, chartData: formatChartData(chart2.rows) },
            inboxTotal: { count: 274, chartData: formatChartData(chart3.rows) }
        });
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
});

// 7. Active Users Table Data
app.get('/api/crm/active-users', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM active_users');

        // Map DB columns to Frontend expected keys
        const formattedUsers = result.rows.map(user => ({
            id: user.id,
            name: user.name,
            role: user.role,
            avatar: user.avatar,
            city: user.city,
            status: user.status,
            statusColor: user.status_color,
            salesData: user.sales_data // Postgres returns integer[] as an array automatically
        }));

        res.json(formattedUsers);
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
});

app.listen(PORT, () => {
    console.log(`CRM Backend running on http://localhost:${PORT}`);
});