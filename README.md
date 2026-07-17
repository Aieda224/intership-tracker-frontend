# Internship Tracker

A full-stack web app to track internship/job applications — company, role, applied date, and status — instead of juggling a messy spreadsheet.

**Live app:** https://internship-tracker-frontend-puce.vercel.app

**Backend API:** https://internship-tracker-backend-bkwt.onrender.com

## Problem

Applying to internships means tracking dozens of applications across different companies and stages. Most students end up using scattered notes or spreadsheets with no easy way to filter or see progress at a glance. This app gives a single dashboard to add, update, search, and filter applications by status.

## Features

- Add, update, and delete applications
- Track status per application: Applied, Interview, Rejected, Offer
- Live stats summary (total applications, count per status)
- Search applications by company name
- Filter applications by status
- Persistent storage via MongoDB — data stays saved across sessions

## Tech Stack

**Frontend:** React, Axios
**Backend:** Node.js, Express
**Database:** MongoDB (Mongoose)
**Deployment:** Vercel (frontend), Render (backend)

## API Endpoints

| Method | Endpoint            | Description                  |
|--------|----------------------|-------------------------------|
| GET    | /applications         | Fetch all applications        |
| POST   | /applications         | Add a new application         |
| PUT    | /applications/:id      | Update an application's status |
| DELETE | /applications/:id      | Delete an application         |

## Running Locally

**Backend**
```bash
cd tracker-backend
npm install
# add MONGO_URI to a .env file
node server.js
```

**Frontend**
```bash
cd tracker-frontend
npm install
npm start
```

## Screenshots

![alt text](image.png)