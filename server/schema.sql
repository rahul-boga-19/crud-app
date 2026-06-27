CREATE DATABASE pern_crud_db;

\c pern_crud_db;

CREATE TABLE tasks (
  id          SERIAL PRIMARY KEY,
  title       VARCHAR(255) NOT NULL,
  description TEXT,
  completed   BOOLEAN DEFAULT FALSE,
  created_at  TIMESTAMP DEFAULT NOW(),
  updated_at  TIMESTAMP DEFAULT NOW()
);

-- Sample data
INSERT INTO tasks (title, description) VALUES
  ('Buy groceries', 'Milk, eggs, bread'),
  ('Complete PERN project', 'Finish the CRUD app'),
  ('Read a book', 'Finish the current chapter');    