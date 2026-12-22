# MT2-LABEXAM — Student Record Management Application

A Semester 3 Web Designing Workshop-3 lab project. Part A is an Express.js REST API backed by a JavaScript array. Part B contains MongoDB queries and runs independently in `mongosh`.

## Requirements

- Node.js (LTS recommended) and npm
- MongoDB Community Server with `mongosh`, or MongoDB Compass
- Postman (for testing API methods)
- Git and a GitHub account

## Project structure

```text
MT2-LABEXAM/
├── package.json
├── package-lock.json
├── .gitignore
├── README.md
├── expressApp.js
├── students.mongodb.js
└── screenshots/
    └── .gitkeep
```

## Part A — Start the Express API

Open Command Prompt / PowerShell in this folder:

```bash
npm install
node expressApp.js
```

Expected terminal message:

```text
Express Server running at http://localhost:4000
```

Open these pages in a browser:

- http://localhost:4000/
- http://localhost:4000/about

The Part A data is stored in memory and resets when the server restarts.

### API endpoints

| Method | URL | Success | Purpose |
|---|---|---:|---|
| GET | `/` | 200 | Department welcome page (HTML) |
| GET | `/about` | 200 | College name and office timings (HTML) |
| GET | `/students` | 200 | Return all students (JSON) |
| GET | `/students/count` | 200 | Return `{ "total": number }` |
| GET | `/students/:id` | 200 | Return one student; 404 if missing |
| POST | `/students` | 201 | Add a student; 400 invalid input; 409 duplicate id |
| PUT | `/students/:id` | 200 | Update supplied fields without changing id; 400 invalid input; 404 missing |
| DELETE | `/students/:id` | 200 | Delete a student; 404 missing |
| Any unknown route | — | 404 | JSON route-not-found message |

Malformed JSON returns 400. Other server errors return 500.

### Postman test instructions

For POST and PUT, select **Body → raw → JSON** and set header `Content-Type: application/json`.

Example POST body:

```json
{
  "id": 4,
  "name": "Tanya Arora",
  "department": "IT",
  "city": "Delhi",
  "marks": 73,
  "attendance": 81
}
```

Suggested demonstration sequence (use the same server session):

1. `GET http://localhost:4000/students`
2. `GET http://localhost:4000/students/count`
3. `GET http://localhost:4000/students/1`
4. `POST http://localhost:4000/students` with the JSON above.
5. `PUT http://localhost:4000/students/4` with body:
   ```json
   { "marks": 80, "city": "Noida" }
   ```
6. `DELETE http://localhost:4000/students/4`
7. Error test: `GET http://localhost:4000/students/999` (404).
8. Validation test: POST with `"marks": 120` (400).
9. Duplicate test: POST the same id twice (second request returns 409).
10. Invalid JSON test: send malformed raw JSON such as `{ "id": 5,` with `Content-Type: application/json` (400).
11. Unknown route test: `GET http://localhost:4000/not-a-route` (404).

## Part B — Run MongoDB queries

Start MongoDB Server first. Open a terminal in the project folder and run:

```bash
mongosh "mongodb://127.0.0.1:27017" students.mongodb.js
```

Alternatively, open `mongosh` and execute the sections of `students.mongodb.js` in order. In MongoDB Compass, connect to `mongodb://127.0.0.1:27017`, select/create `collegeDB`, and run the commands in the embedded Mongosh.

**Important:** The setup `insertMany()` section is intended to run once on a fresh database. Running it repeatedly creates duplicate records because this exercise does not define a unique index. For a clean repeat of the whole exercise, run `db.students.drop()` first, then run the file again.

### MongoDB task summary

- Q5: Insert Kabir Anand (id 7), then find IT students.
- Q6: Find names and marks in the inclusive 60–90 range.
- Q7: Find CSE/ECE students with attendance at least 70, sorted by marks descending.
- Q8: Increment IT marks by 5 and use `$addToSet` to add `topper` to id 2 without duplicates.
- Q9: One ordered `bulkWrite()` inserts id 8, increments id 3 marks, upserts id 15 with marks 60, then deletes students whose attendance is below 60.

## Screenshots to capture

Save screenshots in `screenshots/`. Capture your own actual running output; do not use sample/fabricated screenshots.

1. Server running in terminal with the localhost URL.
2. Browser showing `/`.
3. Browser showing `/about`.
4. Postman GET `/students`.
5. Postman POST `/students` showing request body and 201 response.
6. Postman PUT `/students/4` showing request body and 200 response.
7. Postman DELETE `/students/4` showing 200 response.
8. One error response (for example missing student 404 or invalid marks 400).
9. MongoDB Q5 output.
10. MongoDB Q6 output.
11. MongoDB Q7 output.
12. MongoDB Q8 output (IT marks and id 2 skills).
13. MongoDB Q9 bulkWrite result and final collection.

## GitHub submission

Create an **empty** GitHub repository named `MT2-LABEXAM` (do not initialize it with a README or license). Then, from this project directory:

```bash
git init
git add .gitignore package.json package-lock.json
git commit -m "Initial project setup"

git add expressApp.js
git commit -m "Add Express student records API"

git add students.mongodb.js
git commit -m "Add MongoDB queries"

git add README.md screenshots
git commit -m "Add documentation and screenshots"

git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/MT2-LABEXAM.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username. If Git reports that `package-lock.json` does not exist, run `npm install` first.

To check your commits:

```bash
git log --oneline
git status
```

`git status` should report a clean working tree after all files and screenshots are committed.

## Demonstration checklist

- [ ] Explain that Part A uses an in-memory JavaScript array, not MongoDB.
- [ ] Show both HTML pages.
- [ ] Demonstrate GET, count, GET by id, POST, PUT and DELETE.
- [ ] Show a 400, 404 and 409 response, plus malformed JSON handling.
- [ ] Explain the MongoDB operators `$gte`, `$lte`, `$in`, `$inc`, `$addToSet`, `$set`, `upsert` and `bulkWrite`.
- [ ] Show the final MongoDB collection and GitHub commit history.
