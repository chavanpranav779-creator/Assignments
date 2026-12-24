CREATE DATABASE IF NOT EXISTS dkte_cms;
USE dkte_cms;

-- Run this file on a fresh database. If you already created these tables,
-- compare their column names with this schema before running the application.

CREATE TABLE IF NOT EXISTS users (
  user_id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  phone VARCHAR(15),
  designation VARCHAR(100),
  role ENUM('ADMIN', 'COORDINATOR', 'STAFF') NOT NULL,
  status ENUM('ACTIVE', 'INACTIVE') DEFAULT 'ACTIVE'
);

CREATE TABLE IF NOT EXISTS courses (
  course_id INT PRIMARY KEY AUTO_INCREMENT,
  course_name VARCHAR(150) NOT NULL,
  description TEXT,
  start_date DATE,
  end_date DATE,
  total_planned_hours INT NOT NULL,
  status ENUM('ACTIVE', 'INACTIVE') DEFAULT 'ACTIVE'
);

CREATE TABLE IF NOT EXISTS modules (
  module_id INT PRIMARY KEY AUTO_INCREMENT,
  course_id INT NOT NULL,
  module_name VARCHAR(150) NOT NULL,
  description TEXT,
  planned_hours INT NOT NULL,
  status ENUM('ACTIVE', 'INACTIVE') DEFAULT 'ACTIVE',
  CONSTRAINT fk_modules_course
    FOREIGN KEY (course_id) REFERENCES courses(course_id)
    ON UPDATE CASCADE ON DELETE RESTRICT
);

-- Optional sample course and module. Add sample records only once.
INSERT INTO courses (course_name, description, total_planned_hours)
SELECT 'AI and Data Science', 'DKTE AI and Data Science course', 120
WHERE NOT EXISTS (SELECT 1 FROM courses WHERE course_name = 'AI and Data Science');

INSERT INTO modules (course_id, module_name, description, planned_hours)
SELECT course_id, 'Database Engineering', 'Introduction to database concepts and SQL', 30
FROM courses
WHERE course_name = 'AI and Data Science'
AND NOT EXISTS (
  SELECT 1 FROM modules WHERE module_name = 'Database Engineering'
);