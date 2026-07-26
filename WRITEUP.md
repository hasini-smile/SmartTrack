# SmartTrack — Technical Write-Up

## 1. Project Overview

SmartTrack is a student academic planning and progress-tracking web application designed to help students monitor their graduation requirements, completed credits, course baskets, and academic progress in one place.

The application provides a dashboard for viewing academic progress and a planner for adding courses and tracking credits. It also includes authentication and cloud-based storage so that student data can be associated with the logged-in user.

The project was built using **Next.js, React, TypeScript/JavaScript, Tailwind CSS, Firebase Authentication, Firebase Firestore, and Recharts**.

## 2. Technical Decisions

### Next.js and React

Next.js was used as the main web framework because it provides a structured application architecture, routing through the App Router, and a convenient foundation for building a modern React application.

React state and effects are used to manage interactive data such as courses, credits, authentication state, and dashboard calculations.

### Tailwind CSS

Tailwind CSS was used for styling because it allows the interface to be developed quickly using utility classes. This was particularly useful for creating consistent cards, tables, buttons, forms, spacing, and responsive layouts during development.

### Firebase Authentication

Firebase Authentication was selected to handle user login, signup, and logout. Authentication allows SmartTrack to identify individual users and associate their academic information with their Firebase user ID.

### Firebase Firestore

Firestore is used as the application's cloud database. Student profiles and course information are stored under user-specific documents and collections.

A major implementation decision was to use Firestore's real-time listener functionality for course data. This allows the dashboard to update automatically when a course is added or changed in the planner without requiring a manual page refresh.

### Recharts

Recharts was used to display GPA-related information visually. Charts make academic progress easier to understand than presenting all information only as numbers.

## 3. Key Features

The current application includes:

* Student signup and login
* Firebase authentication
* Logout functionality
* Student dashboard
* Course planner
* Course credit tracking
* Basket-wise credit tracking
* Remaining-credit calculation
* Graduation progress calculation
* GPA visualization
* Firestore-based course storage
* Real-time dashboard updates
* Responsive UI using Tailwind CSS

## 4. Challenges Faced

One of the main challenges was connecting the frontend state of the planner with the dashboard. Initially, the dashboard relied on locally stored course information. This worked for basic functionality but was not ideal for a cloud-based application.

The implementation was improved by moving course tracking to Firestore and using a real-time `onSnapshot` listener. This made the dashboard respond automatically when courses were added from the planner.

Another challenge was handling Firebase authentication state correctly. `auth.currentUser` can temporarily be unavailable while Firebase restores the authentication session. The dashboard was therefore changed to listen for authentication changes using `onAuthStateChanged` and then use the authenticated user when setting up the Firestore listener.

Git and GitHub were also used throughout development to maintain a safe version history and provide a public repository for evaluation.

## 5. What I Would Do With More Time

With additional development time, I would extend SmartTrack in several areas.

First, I would complete the student profile system so that saved department and batch information is loaded and edited reliably from Firestore.

Second, I would improve the GPA system so that GPA and CGPA are calculated dynamically from course grades instead of relying on static sample values.

I would also add a more comprehensive course-history system, stronger validation, and additional analytics such as semester-wise performance, credit completion trends, and graduation requirement visualizations.

Another planned improvement would be an AI-powered academic assistant that could use the student's profile, completed courses, remaining requirements, and academic progress to provide personalized planning suggestions.

Finally, I would deploy the application publicly and improve the overall UI/UX through additional testing, accessibility improvements, error handling, and responsive design refinement.

## 6. Conclusion

SmartTrack demonstrates how a modern web application can combine React-based frontend development, cloud authentication, real-time database functionality, and data visualization to solve a practical student-planning problem.

The project provides a foundation that can be expanded into a more complete academic management and planning platform.
