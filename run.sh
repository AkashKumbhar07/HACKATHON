#!/bin/bash

GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
CYAN='\033[0;36m'
NC='\033[0m'

BACKEND_DIR="$(dirname "$0")/Backend"
FRONTEND_DIR="$(dirname "$0")/frontend"
BACKEND_PID_FILE="/tmp/hackathon-backend.pid"
FRONTEND_PID_FILE="/tmp/hackathon-frontend.pid"

check_prereqs() {
  if ! command -v java &> /dev/null; then
    echo -e "${RED}Java not found. Please install JDK 17+${NC}"
    exit 1
  fi
  if ! command -v node &> /dev/null; then
    echo -e "${RED}Node.js not found. Please install Node 18+${NC}"
    exit 1
  fi
  if [ ! -f "$BACKEND_DIR/mvnw" ]; then
    echo -e "${RED}Maven wrapper not found at $BACKEND_DIR/mvnw${NC}"
    exit 1
  fi
  chmod +x "$BACKEND_DIR/mvnw" 2>/dev/null
  if [ ! -d "$FRONTEND_DIR/node_modules" ]; then
    echo -e "${YELLOW}Installing frontend dependencies...${NC}"
    (cd "$FRONTEND_DIR" && npm install) || {
      echo -e "${RED}Failed to install frontend dependencies${NC}"
      exit 1
    }
  fi
}

start_backend() {
  if [ -f "$BACKEND_PID_FILE" ] && kill -0 "$(cat "$BACKEND_PID_FILE")" 2>/dev/null; then
    echo -e "${YELLOW}Backend is already running (PID: $(cat "$BACKEND_PID_FILE"))${NC}"
    return
  fi
  echo -e "${CYAN}Starting backend...${NC}"
  (cd "$BACKEND_DIR" && ./mvnw spring-boot:run -q) &
  echo $! > "$BACKEND_PID_FILE"
  echo -e "${GREEN}Backend starting on http://localhost:8082${NC}"
}

stop_backend() {
  if [ -f "$BACKEND_PID_FILE" ]; then
    PID=$(cat "$BACKEND_PID_FILE")
    if kill -0 "$PID" 2>/dev/null; then
      echo -e "${YELLOW}Stopping backend (PID: $PID)...${NC}"
      kill "$PID" 2>/dev/null
      wait "$PID" 2>/dev/null
    fi
    rm -f "$BACKEND_PID_FILE"
    echo -e "${GREEN}Backend stopped${NC}"
  else
    echo -e "${YELLOW}Backend is not running${NC}"
  fi
}

restart_backend() {
  stop_backend
  sleep 2
  start_backend
}

start_frontend() {
  if [ -f "$FRONTEND_PID_FILE" ] && kill -0 "$(cat "$FRONTEND_PID_FILE")" 2>/dev/null; then
    echo -e "${YELLOW}Frontend is already running (PID: $(cat "$FRONTEND_PID_FILE"))${NC}"
    return
  fi
  echo -e "${CYAN}Starting frontend...${NC}"
  (cd "$FRONTEND_DIR" && BROWSER=none PORT=3000 npm start) &
  echo $! > "$FRONTEND_PID_FILE"
  echo -e "${GREEN}Frontend starting on http://localhost:3000${NC}"
}

stop_frontend() {
  if [ -f "$FRONTEND_PID_FILE" ]; then
    PID=$(cat "$FRONTEND_PID_FILE")
    if kill -0 "$PID" 2>/dev/null; then
      echo -e "${YELLOW}Stopping frontend (PID: $PID)...${NC}"
      kill "$PID" 2>/dev/null
      wait "$PID" 2>/dev/null
    fi
    rm -f "$FRONTEND_PID_FILE"
    echo -e "${GREEN}Frontend stopped${NC}"
  else
    echo -e "${YELLOW}Frontend is not running${NC}"
  fi
}

restart_frontend() {
  stop_frontend
  sleep 2
  start_frontend
}

show_menu() {
  clear
  echo -e "${CYAN}========================================${NC}"
  echo -e "${CYAN}    HACKATHON Shopping Cart Launcher    ${NC}"
  echo -e "${CYAN}========================================${NC}"
  echo ""
  echo -e "  ${GREEN}1)${NC} Start Backend  (port 8082)"
  echo -e "  ${GREEN}2)${NC} Start Frontend (port 3000)"
  echo -e "  ${GREEN}3)${NC} Start Both"
  echo -e "  ${GREEN}4)${NC} Restart Backend"
  echo -e "  ${GREEN}5)${NC} Restart Frontend"
  echo -e "  ${GREEN}6)${NC} Restart Both"
  echo -e "  ${GREEN}7)${NC} Stop Backend"
  echo -e "  ${GREEN}8)${NC} Stop Frontend"
  echo -e "  ${GREEN}9)${NC} Stop Both"
  echo -e "  ${GREEN}0)${NC} Exit"
  echo ""
  echo -n "  Choose an option: "
}

check_prereqs

while true; do
  show_menu
  read -r choice
  case $choice in
    1) start_backend ;;
    2) start_frontend ;;
    3) start_backend; start_frontend ;;
    4) restart_backend ;;
    5) restart_frontend ;;
    6) restart_backend; restart_frontend ;;
    7) stop_backend ;;
    8) stop_frontend ;;
    9) stop_backend; stop_frontend ;;
    0) echo -e "${CYAN}Goodbye!${NC}"; exit 0 ;;
    *) echo -e "${RED}Invalid option${NC}"; sleep 1 ;;
  esac
  if [ "$choice" != "0" ]; then
    echo ""
    echo -n "Press Enter to continue..."
    read -r
  fi
done
