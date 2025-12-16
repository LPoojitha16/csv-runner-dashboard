CSV Runner Dashboard

1. Project Overview

This project is built as part of the CSV Runner Dashboard challenge.
The application allows users to upload a CSV file containing running data (date, person, miles) and visualizes the data using summary metrics and charts.
The goal is to convert raw CSV data into meaningful insights through a clean and user-friendly dashboard.

2. Assumptions

->The CSV file must contain exact headers: date, person, miles.
->The miles column is assumed to be a numeric value.
->CSV parsing and validation are handled on the client side.
->Data persistence is handled using localStorage (no backend or database).
->The application is intended for single-session analysis, not long-term storage.

3. Prerequisites

->Node.js version 18 or above
->npm package manager
->Modern browser (Chrome / Edge recommended)
->Tools & libraries used
   ->Next.js (App Router)
   ->Tailwind CSS
   ->shadcn/ui
   ->PapaParse
   ->Recharts

4. Setup
Install
npm install

Env
->No environment variables are required for this project.
->.env.example is not needed since no secrets or APIs are used.

Seed (Sample Data)
Create a sample CSV file named sample.csv:
date,person,miles
2024-01-01,Alice,5
2024-01-02,Bob,3
2024-01-03,Alice,4

5. Run & Verify
Commands
npm run dev

Application will run at:
http://localhost:3000

Step-by-step Verification:
1.Open the app in browser.
2.Upload a valid CSV file with required columns.
3.Verify that invalid CSV files show error messages.
4.After successful upload, user is redirected to the dashboard.
5.Verify:
->Overall metrics (total, average, min, max).
->Per-person metrics.
->Charts render correctly.

6. Features & Limitations
What Works:
->CSV upload with validation
->Error handling for invalid CSV
->Overall metrics (total, average, min, max)
->Per-person metrics
->Bar chart (miles by person)
->Line chart (miles over time)
->Clean and responsive UI

Limitations:
->No backend or database
->Data resets on page refresh
->No authentication

Future Improvements:
->Backend persistence
->CSV download/export
->Filters by date/person
->Dark mode support

7. Notes on Architecture
Folder Structure:
->app/ – Pages and routing (Next.js App Router)
->components/ – Reusable UI and dashboard components
->lib/ – CSV parsing, metrics, and chart utilities
->types/ – TypeScript types

Key Components:
->CsvUpload – Handles CSV upload and validation
->StatCard – Displays metrics
->Chart components – Data visualization
->State & Data Approach
->React state for UI
->localStorage for temporary data persistence
->Client-side computation for metrics and charts

8. Accessibility & UI
->Semantic HTML elements used
->Clear labels and instructions for file upload
->Sufficient color contrast
->Consistent spacing and typography using Tailwind
->Responsive layout for different screen sizes
