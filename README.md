# Jenny Dental Care

A modern dental clinic website built with React and Vite for a patient-friendly, India-focused dental care brand.

## Features

- Responsive dental clinic landing page
- Appointment booking flow
- Services catalog and treatment details
- Smile quiz and patient engagement section
- Local India clinic branding and contact details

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
npm run dev -- --host 0.0.0.0
```

4. Open the app in your browser:

```text
http://localhost:5173/
```

If port 5173 is already in use by another app, Vite will automatically choose another port such as 5174 or 4173. In that case, use the URL shown in the terminal output.

Example:

```text
Local: http://localhost:5174/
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

### Option 2: Local preview

```bash
npm run preview -- --host 0.0.0.0
```

Then open the preview URL shown in the terminal.

## Project structure

- `src/` — React app source files
- `public/` — static assets and images
- `dist/` — production build output

## Notes

- The app is configured for Vite and React.
- To stop the local server, press `Ctrl + C` in the terminal.
