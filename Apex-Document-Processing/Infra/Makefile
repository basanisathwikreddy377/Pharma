.PHONY: help up down restart logs build clean dev prod

# Default target
help:
	@echo "Pharma Document Processing - Infrastructure Commands"
	@echo ""
	@echo "Usage: make [target]"
	@echo ""
	@echo "Targets:"
	@echo "  up        Start all services (production)"
	@echo "  dev       Start development services (no monitoring)"
	@echo "  down      Stop all services"
	@echo "  restart   Restart all services"
	@echo "  logs      View logs for all services"
	@echo "  build     Build all Docker images"
	@echo "  clean     Remove all containers and volumes"
	@echo "  ps        List running containers"
	@echo ""
	@echo "Service-specific:"
	@echo "  logs-backend    View backend logs"
	@echo "  logs-chatbot    View chatbot logs"
	@echo "  logs-krakend    View KrakenD logs"
	@echo "  logs-prometheus View Prometheus logs"
	@echo "  logs-grafana    View Grafana logs"

# Start all services (production)
up:
	docker-compose up -d
	@echo ""
	@echo "Services started!"
	@echo "  - API Gateway:  http://localhost:8080"
	@echo "  - Backend API:  http://localhost:8000"
	@echo "  - Chatbot API:  http://localhost:8001"
	@echo "  - Prometheus:   http://localhost:9090"
	@echo "  - Grafana:      http://localhost:3001 (admin/admin)"

# Start development services
dev:
	docker-compose -f docker-compose.dev.yml up -d
	@echo ""
	@echo "Development services started!"
	@echo "  - API Gateway:  http://localhost:8080"
	@echo "  - Backend API:  http://localhost:8000"
	@echo "  - Chatbot API:  http://localhost:8001"

# Stop all services
down:
	docker-compose down
	docker-compose -f docker-compose.dev.yml down 2>/dev/null || true

# Restart services
restart: down up

# View all logs
logs:
	docker-compose logs -f

# Build images
build:
	docker-compose build --no-cache

# Clean up everything
clean:
	docker-compose down -v --rmi all
	docker-compose -f docker-compose.dev.yml down -v --rmi all 2>/dev/null || true

# List containers
ps:
	docker-compose ps

# Service-specific logs
logs-backend:
	docker-compose logs -f backend

logs-chatbot:
	docker-compose logs -f chatbot

logs-krakend:
	docker-compose logs -f krakend

logs-prometheus:
	docker-compose logs -f prometheus

logs-grafana:
	docker-compose logs -f grafana
