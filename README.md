# SmartTrack

SmartTrack is a student academic planning and graduation progress tracking web application. It helps students manage courses, monitor completed and remaining credits, track basket-wise requirements, visualize GPA, and monitor overall graduation progress.

## Features

* Student authentication with Firebase
* Student dashboard
* Course planner
* Course and credit tracking
* Basket-wise credit requirements
* Remaining credit calculation
* Graduation progress tracking
* GPA visualization using Recharts
* Firebase Firestore cloud storage
* Real-time dashboard updates when courses are added
* Responsive interface using Tailwind CSS

## Tech Stack

* **Next.js**
* **React**
* **TypeScript**
* **Tailwind CSS**
* **Firebase Authentication**
* **Firebase Firestore**
* **Recharts**

## How It Works

Students log in and access their academic dashboard. Courses can be added through the Planner. Course information is stored in Firebase Firestore, and the Dashboard uses a real-time Firestore listener to automatically update completed credits, basket-wise credits, and graduation progress when course data changes.

## Project Documentation

The technical write-up covering technical decisions, challenges, and future improvements is available in:

[WRITEUP.md](./WRITEUP.md)

## Demo Video

[Watch the SmartTrack Demo](https://youtu.be/El5spoLlGU0)

## Running the Project Locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Then open:

```text
http://localhost:3000
```

## Future Improvements

With more development time, SmartTrack could include a fully dynamic GPA/CGPA calculation system, a more complete student profile system, additional academic analytics, improved error handling and accessibility, and an AI-powered academic planning assistant.

## Author

SmartTrack — Student Academic Progress Tracking Project
