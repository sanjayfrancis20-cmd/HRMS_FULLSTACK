USE hrms_db;

INSERT INTO organisations (name) VALUES ('Demo Org');

INSERT INTO users (organisation_id, email, password_hash)
VALUES (1, 'admin@demo.com',
'$2a$10$wb9vrqJ..KkFakE8oBIE4OD2yab2LBif8PVfHhp01gDg9Q8aQt4au'); 
-- password: admin123  (bcrypt hash example)

INSERT INTO employees (organisation_id, first_name, last_name, email, job_title)
VALUES
(1, 'John', 'Doe', 'john@demo.com', 'Developer'),
(1, 'Jane', 'Smith', 'jane@demo.com', 'Designer');

INSERT INTO teams (organisation_id, name, description)
VALUES
(1, 'Engineering', 'Developers and engineers'),
(1, 'Design', 'UI/UX team');

INSERT INTO employee_teams (employee_id, team_id)
VALUES
(1, 1),
(2, 2);
