# To-Do List Project

This document outlines the features and API endpoints for the To-Do List application.

## Authentication

### User Sign Up

-   **Endpoint:** `POST /api/auth/signup`
-   **Description:** Registers a new user.
-   **Request Body:**
  ```json
  {
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123"
  }
  ```
-   **Response:**
  ```json
  {
    "message": "User registered successfully!"
  }
  ```

### User Sign In

-   **Endpoint:** `POST /api/auth/signin`
-   **Description:** Authenticates a user and returns a token.
-   **Request Body:**
  ```json
  {
    "email": "test@example.com",
    "password": "password123"
  }
  ```
-   **Response:**
  ```json
  {
    "token": "your_jwt_token_here",
    "username": "testuser"
  }
  ```

## To-Do List CRUD Operations

These endpoints require authentication. The JWT token must be included in the `Authorization` header as a Bearer token.

### Create a Task (Create)

-   **Endpoint:** `POST /api/tasks`
-   **Description:** Adds a new task to the user's to-do list.
-   **Request Body:**
  ```json
  {
    "title": "My first task",
    "description": "Details about the task."
  }
  ```
-   **Response:** The newly created task object.

### Get All Tasks (Read)

-   **Endpoint:** `GET /api/tasks`
-   **Description:** Retrieves all tasks for the authenticated user.
-   **Response:** An array of task objects.

### Update a Task (Update)

-   **Endpoint:** `PUT /api/tasks/:id`
-   **Description:** Updates an existing task by its ID.
-   **Request Body:**
  ```json
  {
    "title": "Updated task title",
    "completed": true
  }
  ```
-   **Response:** The updated task object.

### Delete a Task (Delete)

-   **Endpoint:** `DELETE /api/tasks/:id`
-   **Description:** Deletes a task by its ID.
-   **Response:** A confirmation message.
