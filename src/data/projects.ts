import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    title: "Driving school system",
    description:
      "A web platform that streamlines student registration, instructor assignments, lesson scheduling and exam bookings for a driving school. Built with Express.js, JavaScript, React, TypeScript and PostgreSQL.",
    repoUrl: "https://github.com/ShumShufer",
    liveUrl: "https://shumshufer-frontend.onrender.com/",
    image: "/projects/driving-school.png",
  },
  {
    title: "Electronic health record system",
    description:
      "A web-based EHR for managing patient records, doctor care-team assignments, doctor availability, and clinic visits through a Waiting → With Doctor → Completed queue. Includes admin login and a dashboard for tracking patients, doctors, and visits. Built with Python, FastAPI, React, TypeScript, and PostgreSQL.",
    repoUrl: "https://github.com/yonaskelem-dev",
    liveUrl: "#",
    image: "/projects/electronic-health-record.png",
  },
  {
    title: "Smart Expense Tracker",
    description:
      "A full-stack web app that lets users record income/expenses, view dashboards, split bills, and manage their personal account. It uses FastAPI + PostgreSQL for the backend and React + TailwindCSS for the frontend.",
    repoUrl: "https://github.com/yonaskelem-dev/smart-expense-tracker",
    liveUrl: "https://smart-expense-tracker-gray-eight.vercel.app/",
    image: "/projects/smart-expense-tracker.png",
  },
];
