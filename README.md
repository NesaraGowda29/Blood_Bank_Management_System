<div align="center">
 
# 🩸 Smart Emergency Blood Bank Management System
 
**Donor Registry, Blood Inventory & Emergency Request Management System.**
A dark-themed web interface for blood bank operations, paired with a MySQL relational schema.
 
[Overview](#overview) · [ER Diagram](#er-diagram) · [Quick Start](#quick-start) · [Module Index](#module-index) · [Module Details](#module-details) · [Database Design](#database-design) · [Limitations](#limitations) · [Author](#author)
 
</div>
 
---
 
## Overview
 
**Smart Blood Bank DBMS** helps staff register donors, record blood bags with expiry dates, handle emergency hospital requests and preview SQL query results.
 
**Tech stack:** HTML5 · CSS3 · JavaScript · Browser localStorage · MySQL (schema)
 
> [!NOTE]
> The web app runs entirely in the browser and stores data in localStorage. It does not connect to MySQL; sql/schema.sql is the matching database design.
 
---
 
## ER Diagram
 
```mermaid
erDiagram
    DONORS {
        INT donor_id PK
        VARCHAR full_name
        ENUM blood_group
        INT age
        VARCHAR phone UK
        VARCHAR city
        DATE last_donation_date
        TIMESTAMP created_at
    }
 
    BLOOD_UNITS {
        INT bag_id PK
        INT donor_id FK
        ENUM blood_group
        INT volume_ml
        DATE collected_date
        DATE expiry_date
        ENUM status
    }
 
    BLOOD_REQUESTS {
        INT request_id PK
        VARCHAR hospital_name
        ENUM blood_group
        INT units_needed
        ENUM urgency
        ENUM status
        TIMESTAMP requested_at
    }
 
    DONORS ||--o{ BLOOD_UNITS : "donates"
```
 
---
 
## Quick Start
 
**1. Clone the repository**
 
```bash
git clone https://github.com/NesaraGowda29/Blood_Bank_Management_System.git
cd Blood_Bank_Management_System

```
 
**2. Run the web application**
 
Open Blood_Bank_Management_System/html/index.html in a modern browser. No installation or server is needed.
 
```bash
# Windows
start Blood_Bank_Management_System/html/index.html
 
# macOS
open Blood_Bank_Management_System/html/index.html
 
# Linux
xdg-open Blood_Bank_Management_System/html/index.html
```
 
**3. Set up the database (optional, MySQL 8.0.16+)**
 
```bash
mysql -u root -p < Blood_Bank_Management_System/sql/schema.sql
```
 
> [!WARNING]
> The script drops and recreates the donors, blood_units and blood_requests tables in the Blood_Bank_Management_System database.
 
### Repository structure
 
```text
Blood_Bank_Management_System/
├── README.md
├── db1.png ... db7.png           
└── Blood_Bank_Management_System/
    ├── html/
    │   └── index.html            
    ├── css/
    │   └── style.css            
    ├── js/
    │   └── app.js               
    └── sql/
        └── schema.sql           
```
 
---
 
## Module Index
 
| # | Module | File / View | Core Idea | Interaction |
|--:|--------|-------------|-----------|-------------|
| 1 | Dashboard | Dashboard tab | Summary cards, availability and requests | View / Reset |
| 2 | Donors | Donors tab | Register, filter and remove donors | Form + Table |
| 3 | Blood Units | Blood Units tab | Record donated blood bags | Form + Table |
| 4 | Requests | Requests tab | Create requests and issue units | Form + Action |
| 5 | SQL Console | SQL Console tab | Preview preset queries | Dropdown + Run |
| 6 | Database Schema | sql/schema.sql | Relational design | SQL file |
 
---
 
## Module Details
 
Click any module to expand it.
 
<details>
<summary><b>1 · Dashboard</b></summary>
 
<br>
 
* Shows Registered Donors, Available Blood Units, Pending Requests and Fulfilled Requests.
* Displays availability for all 8 blood groups.
* Lists hospital requests with urgency and status badges.
* **Reset Sample Data** restores the demo records.
 
![Dashboard](db1.png)
 
</details>
 
<details>
<summary><b>2 · Donor Registry</b></summary>
 
<br>
 
* Captures name, blood group, age (18–65), phone and city.
* Accepts only 10-digit phone numbers starting with 6, 7, 8 or 9.
* Filters donors by blood group and allows removal.
 
![Donor Registry](db2.png)
 
</details>
 
<details>
<summary><b>3 · Blood Bag Inventory</b></summary>
 
<br>
 
* Takes the Donor ID, volume (250–500 ml) and collection date.
* Fills the blood group automatically from the donor record.
* Sets the expiry date to 42 days after collection.
 
![Blood Bag Inventory](db3.png)
 
</details>
 
<details>
<summary><b>4 · Hospital Blood Requests</b></summary>
 
<br>
 
* Captures hospital or patient name, blood group, units (1–10) and urgency (Critical, High, Normal).
* **Issue Units** marks matching bags as Issued and the request as Fulfilled.
* Shows a warning when stock of that blood group is insufficient.
 
![Hospital Blood Requests](db4.png)
 
</details>
 
<details>
<summary><b>5 · SQL Console: Available Units by Blood Group</b></summary>
 
<br>
 
```sql
SELECT blood_group, COUNT(*) AS available_units
FROM blood_units
WHERE status = 'Available'
GROUP BY blood_group;
```
 
![Available Units](db5.png)
 
</details>
 
<details>
<summary><b>6 · SQL Console: Eligible Donors</b></summary>
 
<br>
 
```sql
SELECT donor_id, full_name, blood_group, city
FROM donors
WHERE age BETWEEN 18 AND 65;
```
 
![Eligible Donors](db6.png)
 
</details>
 
<details>
<summary><b>7 · SQL Console: Pending Requests</b></summary>
 
<br>
 
```sql
SELECT request_id, hospital_name, blood_group, units_needed, urgency
FROM blood_requests
WHERE status = 'Pending';
```
 
![Pending Requests](db7.png)
 
</details>
 
> The SQL Console simulates these results in JavaScript; no SQL is executed.
 
---
 
## Database Design
 
| Object | Type | Purpose |
|--------|------|---------|
| donors | Table | Donor details, unique phone number, age check |
| blood_units | Table | Blood bags linked to donors (cascade on delete and update) |
| blood_requests | Table | Hospital requests with urgency and status |
| available_blood_summary | View | Available units and total volume per blood group |
| trg_set_expiry_before_insert | Trigger | Sets a 42-day expiry when none is given |
| trg_unit_group_from_donor | Trigger | Validates the donor and copies their blood group |
 
---
 
## Limitations
 
* Data stays in one browser and there is no login.
* Expired bags are not marked automatically and can still be issued.
* Removing a donor in the web app keeps their blood bags, unlike the SQL cascade.
* User input is not escaped before display, so use it for demonstration only.
 
---
 
## Author
 
**Nesara M Gowda**  
GitHub: [@NesaraGowda29](https://github.com/NesaraGowda29)
 
