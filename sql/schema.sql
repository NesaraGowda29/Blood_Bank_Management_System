-- Smart Blood Bank DBMS Relational Schema (SQL)
CREATE DATABASE IF NOT EXISTS smart_blood_bank;
USE smart_blood_bank;

DROP TABLE IF EXISTS blood_requests;
DROP TABLE IF EXISTS blood_units;
DROP TABLE IF EXISTS donors;

CREATE TABLE donors (
    donor_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    blood_group ENUM('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-') NOT NULL,
    age INT NOT NULL CHECK (age BETWEEN 18 AND 65),
    phone VARCHAR(20) NOT NULL UNIQUE,
    city VARCHAR(80) NOT NULL,
    last_donation_date DATE NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE blood_units (
    bag_id INT AUTO_INCREMENT PRIMARY KEY,
    donor_id INT NOT NULL,
    blood_group ENUM('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-') NOT NULL,
    volume_ml INT NOT NULL DEFAULT 450 CHECK (volume_ml BETWEEN 250 AND 500),
    collected_date DATE NOT NULL,
    expiry_date DATE NOT NULL,
    status ENUM('Available', 'Issued', 'Expired') NOT NULL DEFAULT 'Available',
    CONSTRAINT fk_units_donor FOREIGN KEY (donor_id)
        REFERENCES donors(donor_id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);

CREATE TABLE blood_requests (
    request_id INT AUTO_INCREMENT PRIMARY KEY,
    hospital_name VARCHAR(120) NOT NULL,
    blood_group ENUM('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-') NOT NULL,
    units_needed INT NOT NULL CHECK (units_needed > 0),
    urgency ENUM('Critical', 'High', 'Normal') NOT NULL DEFAULT 'Normal',
    status ENUM('Pending', 'Fulfilled', 'Cancelled') NOT NULL DEFAULT 'Pending',
    requested_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE VIEW available_blood_summary AS
SELECT
    blood_group,
    COUNT(*) AS available_units,
    SUM(volume_ml) AS total_volume_ml
FROM blood_units
WHERE status = 'Available'
GROUP BY blood_group;

DELIMITER //
CREATE TRIGGER trg_set_expiry_before_insert
BEFORE INSERT ON blood_units
FOR EACH ROW
BEGIN
    IF NEW.expiry_date IS NULL THEN
        SET NEW.expiry_date = DATE_ADD(NEW.collected_date, INTERVAL 42 DAY);
    END IF;
END //
DELIMITER //
CREATE TRIGGER trg_unit_group_from_donor
BEFORE INSERT ON blood_units
FOR EACH ROW
BEGIN
    DECLARE donor_count INT;
    DECLARE donor_group VARCHAR(3);

    SELECT COUNT(*) INTO donor_count FROM donors WHERE donor_id = NEW.donor_id;
    IF donor_count = 0 THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Donor ID not found in donors table';
    END IF;

    SELECT blood_group INTO donor_group FROM donors WHERE donor_id = NEW.donor_id;
    SET NEW.blood_group = donor_group;
END //
DELIMITER ;

INSERT INTO donors (donor_id, full_name, blood_group, age, phone, city, last_donation_date) VALUES
(101, 'Aarav Sharma', 'O+', 26, '9876543210', 'Bengaluru', '2026-12-01'),
(102, 'Meera Nair', 'A+', 31, '9845012345', 'Mysuru', '2026-12-04'),
(103, 'Rohan Verma', 'B-', 29, '9900112233', 'Mandya', '2026-12-07'),
(104, 'Ananya Rao', 'O-', 24, '9741234567', 'Bengaluru', '2026-12-10'),
(105, 'Karthik Gowda', 'AB+', 35, '9611223344', 'Hubballi', '2026-12-12');

INSERT INTO blood_units (bag_id, donor_id, blood_group, volume_ml, collected_date, expiry_date, status) VALUES
(5001, 101, 'O+', 450, '2026-12-01', '2027-01-12', 'Available'),
(5002, 102, 'A+', 450, '2026-12-04', '2027-01-15', 'Available'),
(5003, 103, 'B-', 450, '2026-12-07', '2027-01-18', 'Available'),
(5004, 104, 'O-', 450, '2026-12-10', '2027-01-21', 'Available'),
(5005, 105, 'AB+', 450, '2026-12-12', '2027-01-23', 'Available'),
(5006, 101, 'O+', 450, '2026-12-14', '2027-01-25', 'Available');

INSERT INTO blood_requests (request_id, hospital_name, blood_group, units_needed, urgency, status) VALUES
(901, 'District General Hospital', 'O+', 1, 'Critical', 'Pending'),
(902, 'Apollo Specialty Care', 'A+', 1, 'High', 'Fulfilled'),
(903, 'City Trauma Center', 'O-', 1, 'Critical', 'Pending');
