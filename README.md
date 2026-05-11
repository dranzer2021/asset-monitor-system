# Asset Monitoring System

Enterprise-style real-time monitoring platform built using:

## Tech Stack

### Backend
- Spring Boot
- PostgreSQL
- RabbitMQ
- WebSockets

### Frontend
- React
- Tailwind CSS
- STOMP WebSocket Client

## Features

- Asset Management
- Fault Management
- Real-time Fault Streaming
- RabbitMQ Event Queue
- WebSocket Live Updates
- Dashboard UI

## Architecture

React Frontend
↓
Spring Boot APIs
↓
RabbitMQ
↓
WebSocket Events
↓
Live Dashboard

## Run Backend

cd asset-monitor-backend
mvnw spring-boot:run

## Run Frontend

cd asset-monitor-frontend
npm install
npm run dev
