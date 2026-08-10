# Jenny Dental Care

A modern dental clinic website built with React and Vite for a patient-friendly, India-focused dental care brand.

## Features

- Responsive dental clinic landing page
- Appointment booking flow
- Services catalog and treatment details
- Smile quiz and patient engagement section
- Local India clinic branding and contact details
- Simple Node.js backend for bookings and enquiries

## Run locally

1. Open a terminal in the project folder:

```bash
cd "c:\Users\Dell\Desktop\Projects\jenny-dental-care"
```

2. Install dependencies:

```bash
npm install
```

3. Start the app:

```bash
npm run dev
```

This runs the React frontend and the backend API together.

- Frontend: http://localhost:5173/
- API: http://localhost:5000/api/health

4. Open the app in your browser:

```text
http://localhost:5173/
```

To stop the app later, press `Ctrl + C` in the terminal.

## Production build

```bash
npm run build
```

This creates the optimized static files in the `dist` folder.

## Simple deployment steps

### Option 1: Netlify / Vercel

1. Push this project to GitHub.
2. Import the repository into Netlify or Vercel.
3. Use the build command:

```bash
npm run build
```

4. Publish the output folder:

```text
dist
```

### Option 2: Render / Railway (Backend)

1. Deploy the Node.js server.
2. Set environment variables:

```bash
PORT=5000
RESEND_API_KEY=your_resend_api_key
CLINIC_EMAIL=hello@yourclinic.com
CLINIC_NAME=Jenny Dental Care
```

3. Use the start command:

```bash
npm start
```

### Option 3: Netlify / Vercel (Frontend)

1. Connect the GitHub repo.
2. Use build command:

```bash
npm run build
```

3. Set output folder:

```text
dist
```

4. Keep the backend on Render or Railway and connect the API URL to the frontend when needed.

## Project structure

- `src/` — React app source files
- `public/` — static assets and images
- `server.js` — Express API for bookings and enquiries
- `data/` — SQLite database storage
- `dist/` — production build output

## Notes

- The frontend is configured for Vite and React.
- The backend stores bookings and enquiries in a local SQLite database.
- To stop the local server, press `Ctrl + C` in the terminal.
