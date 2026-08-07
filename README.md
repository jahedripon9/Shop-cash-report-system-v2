# Shop Cash Report System

A simple cash report management system for shops.

This project is built to help manage daily shop cash records without using a paper notebook. It keeps track of day cash, night cash, expenses, extra income and calculates the final received amount.

> **Note:** This project is still under development. Some features may be changed or added later.

## Features

* Dashboard
* Create daily cash report
* Day cash entry
* Night cash entry
* Expense entry
* Extra income entry
* Automatic cash calculation
* Report history
* Edit and delete reports
* Search reports
* Print report in 4×6 inch paper size
* Backup and restore data
* Shop settings
* Monthly summary

## Cash Calculation

The received amount is calculated based on:

```text
Night Cash - Day Cash - Expenses + Extra Income
```

## Technologies

### Frontend

* React
* Vite
* JavaScript
* CSS

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose

## Data Storage

Currently, the frontend uses browser `localStorage` to store report data.

The project also has a Node.js/Express and MongoDB backend for future API-based data storage and synchronization.

## Project Structure

```text
src/
├── components/
├── pages/
├── utils/
└── App.jsx

server/
├── models/
├── routes/
└── server.js
```

## Run the Project

Clone the repository:

```bash
git clone https://github.com/jahedripon9/Shop-cash-report-system-v2.git
```

Go to the project folder:

```bash
cd Shop-cash-report-system-v2
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

## Backend

Go to the server folder:

```bash
cd server
npm install
```

Create a `.env` file and add the required MongoDB connection information.

Then run the server:

```bash
npm run dev
```

## Current Status

The main cash reporting features are working. I am still working on the backend integration and some other improvements.

## Future Plans

* Complete backend integration
* User authentication
* Better report management
* Cloud data storage
* More detailed monthly reports
* Deployment

## Author

**Jahed Ahmed Ripon**

Frontend / MERN Stack Developer
