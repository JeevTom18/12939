# Notification System Design

This project implements a real-time notification system for campus evaluations, featuring placement alerts, result notifications, and event updates.

## Core Features

- **Real-time notifications** via WebSocket
- **RESTful API** for notification management
- **Unread count tracking** with priority breakdowns
- **Filtering and pagination** for large notification sets
- **Mark as read/unread** functionality
- **Notification deletion**

## Architecture

- **Backend**: Node.js/Express with PostgreSQL and Socket.IO
- **Frontend**: React with Material-UI
- **Real-time**: WebSocket for instant delivery
- **Storage**: PostgreSQL for durable notification storage

## Getting Started

See individual project READMEs for setup instructions:

- [Backend Setup](./notification-app-be/README.md)
- [Frontend Setup](./notification-app-fe/README.md)
