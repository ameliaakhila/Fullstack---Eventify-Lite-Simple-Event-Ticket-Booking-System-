# 📄 SOFTWARE REQUIREMENT SPECIFICATION (SRS)

## 📌 1. INTRODUCTION

### 1.1 Purpose

This document aims to explain the system requirements for the **Eventify Lite** application, which is a simple fullstack web application for event ticket booking.

This document is used as a guide in the following processes:

* System development
* Feature implementation
* Application testing

---

### 1.2 Scope

This application allows users to:

* View the event list
* View event details
* Book event tickets
* View booked tickets
* Add new events

This application is built using:

* **Frontend (FE): React.js**
* **Backend (BE): Node.js (Express)**
* **Database: PostgreSQL**

---

### 1.3 Definitions

| Term    | Description                  |
| ------- | ---------------------------- |
| Event   | An event with available tickets |
| Ticket  | Proof of event booking       |
| Booking | The ticket booking process   |
| Quota   | Maximum number of tickets    |

The existing folder structure should not be changed. Just add and configure the system according to the structure that has already been created.

Backend

Frontend
   /react component installer package
   /react-route-dom
   /node_modules
   /assets
   /components
   /pages
   /routes
   /services

---

## 📌 2. OVERALL DESCRIPTION

### 2.1 System Architecture

```
Frontend (React.js)
        ↓
Backend API (Node.js - Express)
        ↓
Database (PostgreSQL)
```

Explanation:

* Frontend displays the UI and sends requests with an attractive interface
* Backend processes logic and validation
* Database stores event and ticket data

---

### 2.2 User Characteristics

| User           | Description                        |
| -------------- | ---------------------------------- |
| General User   | Can view events & book tickets     |
| Admin (simple) | Can add events                     |

👉 There is no login system (to keep it simple and fast)

---

### 2.3 Assumptions

* Users use a modern browser
* The server runs locally
* No authentication (login/register)

---

## 📌 3. SYSTEM FLOW

### 🔁 Flow 1: Viewing Events

1. User opens the application
2. Frontend sends a request to API `/events`
3. Backend retrieves data from the database
4. Data is displayed as a list

---

### 🔁 Flow 2: Viewing Event Details

1. User clicks one of the events
2. Frontend sends a request to `/events/:id`
3. Backend sends event details
4. Displayed on the detail page

---

### 🔁 Flow 3: Ticket Booking

1. User fills in the form:

   * name
   * email
   * ticket quantity
2. Frontend sends the request to `/tickets`
3. Backend performs validation:

   * event exists
   * event has not expired
   * quota is sufficient
4. If valid:

   * save to database
   * reduce quota
5. If failed:

   * display error

---

### 🔁 Flow 4: Viewing Tickets

1. User opens the ticket page
2. Frontend requests `/tickets`
3. Backend sends ticket data
4. Displayed in a list

---

### 🔁 Flow 5: Adding Events

1. User fills in the event form
2. Frontend sends data to `/events`
3. Backend saves to database
4. Event appears in the list

---

## 📌 4. FUNCTIONAL REQUIREMENTS

### FR-01: Displaying Events

The system must be able to display the event list.

---

### FR-02: Event Details

The system must be able to display event details by ID.

---

### FR-03: Ticket Booking

The system must be able to accept booking data:

* name
* email
* ticket quantity

---

### FR-04: Booking Validation

The system must reject booking if:

* event is not found
* event has already passed
* quota is insufficient

---

### FR-05: Displaying Tickets

The system must display the list of tickets that have been booked.

---

### FR-06: Adding Events

The system must be able to add new events.

---

### FR-07: Ticket Filtering (Optional)

Users can view tickets by a specific event.

---

### FR-08: Event Statistics (Optional)

Display:

* event with the most tickets
* event with the fewest tickets

---

## 📌 5. NON-FUNCTIONAL REQUIREMENTS

### NFR-01: Usability

* Simple and easy-to-understand UI
* Not confusing for users

---

### NFR-02: Performance

* API response time maximum 2 seconds

---

### NFR-03: Reliability

* The system must handle errors properly

---

### NFR-04: Maintainability

* Code structure should be clean and modular

---

### NFR-05: Security

* Input validation on backend
* Prevent SQL Injection

---

## 📌 6. DATABASE DESIGN

### Table: events

| Field       | Type      |
| ----------- | --------- |
| id          | integer   |
| title       | string    |
| description | text      |
| date        | timestamp |
| location    | string    |
| quota       | integer   |

---

### Table: tickets

| Field    | Type        |
| -------- | ----------- |
| id       | integer     |
| event_id | foreign key |
| name     | string      |
| email    | string      |
| quantity | integer     |

---

### Relationship

* 1 Event → Many Tickets

---

## 📌 7. API SPECIFICATION

### Event API

| Method | Endpoint    | Function     |
| ------ | ----------- | ------------ |
| GET    | /events     | List events  |
| GET    | /events/:id | Event detail |
| POST   | /events     | Add event    |
| PUT    | /events/:id | Update event |
| DELETE | /events/:id | Delete event |

---

### Ticket API

| Method | Endpoint | Function      |
| ------ | -------- | ------------- |
| POST   | /tickets | Book tickets  |
| GET    | /tickets | List tickets  |

---

## 📌 8. UI REQUIREMENTS (FRONTEND)

### Pages:

1. Event List
2. Event Detail
3. Booking Form
4. Ticket List
5. Create Event

---

### Components:

* EventCard
* EventDetail
* BookingForm
* TicketTable
* EventForm

---

## 📌 9. CONSTRAINTS

* No authentication
* Focus on core features
* Limited development time (24 hours)

---

## 📌 10. FUTURE IMPROVEMENTS

If there is more time:

* Login system
* Pagination
* Search events
* More interactive UI
* Upload event images