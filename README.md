# Assignment 2: Personal Portfolio Management System (Express.js)

**Name:** Akerke Bekpatsha
**Group:** SE-2508

## Objective

Develop a backend application with Node.js and Express.js for managing personal portfolio profiles, using MVC architecture, modular routing, middleware and centralized error handling. All functionality is available through HTTP endpoints and tested with Postman.

## Project Setup

```bash
git clone <repository-url>
cd <repository-folder>
npm install
npm start
```

The server runs on `http://localhost:3000`.

How the project was created:

1. `npm init -y`
2. `npm install express`
3. Created the folders `models/`, `controllers/`, `routes/`, `middleware/` and the entry file `app.js`.

## Project Structure

```
├── app.js                           # server, express.json(), routes, 404 + error handler
├── models/profileModel.js           # profile data (array) and data operations
├── controllers/profileController.js # request processing and HTTP responses
├── routes/profileRoutes.js          # express.Router() endpoints
└── middleware/validateProfile.js    # required fields validation
```

## API Endpoints

Profile fields: `id`, `name`, `email`, `professionalTitle`, `biography`.

| Method | Endpoint | Description | Success |
| --- | --- | --- | --- |
| GET | /api/profiles | Retrieve all profiles | 200 |
| GET | /api/profiles/:id | Retrieve a specific profile | 200 |
| POST | /api/profiles | Create a new profile | 201 |
| PUT | /api/profiles/:id | Update an existing profile | 200 |
| DELETE | /api/profiles/:id | Delete a profile | 200 |

Request body for POST and PUT:

```json
{
  "name": "Aigerim Sadykova",
  "email": "aigerim@example.com",
  "professionalTitle": "Frontend Developer",
  "biography": "Builds responsive web interfaces."
}
```

## Middleware and Error Handling

- `validateProfile` checks that `name`, `email`, `professionalTitle` and `biography` are non-empty strings before POST and PUT. Otherwise → **400 Bad Request**.
- Malformed JSON in the request body → **400 Bad Request**.
- Profile with the given id does not exist, or the route is unknown → **404 Not Found**.
- Unexpected errors → **500 Internal Server Error**.
- All errors are handled by one centralized error-handling middleware in `app.js` and returned in the same JSON format:

```json
{ "error": { "status": 404, "message": "Profile not found" } }
```

## Postman Testing

### 1. GET /api/profiles — get all profiles (200)
![GET all](screenshots/01-get-all.png)

### 2. GET /api/profiles/1 — get one profile (200)
![GET by id](screenshots/02-get-by-id.png)

### 3. GET /api/profiles/99 — profile not found (404)
![GET not found](screenshots/03-get-not-found.png)

### 4. POST /api/profiles — create profile with valid data (201)
![POST valid](screenshots/04-post-valid.png)

### 5. POST /api/profiles — missing required fields (400)
![POST invalid](screenshots/05-post-invalid.png)

### 6. POST /api/profiles — malformed JSON (400)
![POST malformed JSON](screenshots/06-post-malformed-json.png)

### 7. PUT /api/profiles/3 — update profile with valid data (200)
![PUT valid](screenshots/07-put-valid.png)

### 8. PUT /api/profiles/3 — invalid data (400)
![PUT invalid](screenshots/08-put-invalid.png)

### 9. PUT /api/profiles/99 — profile not found (404)
![PUT not found](screenshots/09-put-not-found.png)

### 10. DELETE /api/profiles/3 — delete profile (200)
![DELETE](screenshots/10-delete.png)

### 11. DELETE /api/profiles/3 — already deleted (404)
![DELETE not found](screenshots/11-delete-not-found.png)

### 12. GET /api/unknown — unknown route (404)
![Unknown route](screenshots/12-unknown-route.png)

## Summary

I created the Node.js project, set up the Express server with `express.json()` and split the code into model, controller and routes so that `app.js` only connects the parts. Profile data is stored in an array in the model; the controller handles the CRUD operations; the router connects endpoints to controller functions. Then I added the validation middleware and the centralized error handler with 400, 404 and 500 JSON responses, and tested every endpoint in Postman with valid and invalid requests.
