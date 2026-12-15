# Course Management API

REST API built with Node.js, Express, MongoDB and Mongoose.

## Setup

1. Run `npm install`
2. Create a `.env` file:

```
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

3. Run `npm run dev`

Base URL: `http://localhost:5000/api/courses`

## Course fields

| Field | Type | Rules |
|---|---|---|
| title | String | required |
| description | String | required |
| instructorName | String | required |
| price | Number | required, minimum 0 |
| category | String | required |
| enrolledStudents | Number | default 0, minimum 0 |

## Endpoints

| Method | Path | Description | Success | Errors |
|---|---|---|---|---|
| POST | `/` | Create a course | 201 | 400 |
| GET | `/` | List courses, optional `?category=` | 200 | |
| GET | `/:id` | Get one course | 200 | 400, 404 |
| PUT | `/:id` | Update the sent fields | 200 | 400, 404 |
| DELETE | `/:id` | Delete a course | 200 | 400, 404 |

## Example

`POST /api/courses`

```json
{
  "title": "Node.js Bootcamp",
  "description": "Build REST APIs with Express and MongoDB",
  "instructorName": "Ahmed Ali",
  "price": 499,
  "category": "Web Development"
}
```

The response is the saved course, including `_id`, `enrolledStudents`, `createdAt` and `updatedAt`.

## Error format

```json
{ "message": "Course not found" }
```

Sample requests for all endpoints are in `requests.http`.
