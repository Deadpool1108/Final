-- 1. Create Tables
CREATE TABLE states (
    state_id INT PRIMARY KEY,
    state_name VARCHAR(50),
    abbreviation VARCHAR(2)
);

CREATE TABLE trails (
    trail_id INT PRIMARY KEY,
    name VARCHAR(100),
    difficulty VARCHAR(20),
    length_miles DECIMAL(4, 1),
    state_id INT,
    FOREIGN KEY (state_id) REFERENCES states(state_id)
);

-- 2. Do 5 INSERT Statements 
INSERT INTO states (state_id, state_name, abbreviation) VALUES 
(1, 'Connecticut', 'CT'),
(2, 'Maine', 'ME'),
(3, 'New Hampshire', 'NH'),
(4, 'Vermont', 'VT'),
(5, 'Massachusetts', 'MA');

INSERT INTO trails (trail_id, name, difficulty, length_miles, state_id) VALUES
(101, 'Bear Mountain Loop', 'Hard', 6.5, 1),
(102, 'Cadillac Mountain', 'Moderate', 4.4, 2),
(103, 'Mount Monadnock', 'Hard', 3.8, 3),
(104, 'Camel''s Hump', 'Hard', 6.0, 4),
(105, 'Sleeping Giant Tower', 'Moderate', 1.5, 1),
(106, 'Bash Bish Falls', 'Easy', 0.6, 5);

-- 3. Do 3 SELECT Queries

-- Query 1: Basic SELECT
SELECT * FROM trails;

-- Query 2: JOIN Query (Related Tables)
SELECT trails.name, states.state_name, trails.difficulty 
FROM trails
JOIN states ON trails.state_id = states.state_id;

-- Query 3: Complex Query
SELECT difficulty, COUNT(*) as total_trails
FROM trails
WHERE length_miles > 2.0
GROUP BY difficulty;