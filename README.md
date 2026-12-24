<div align="center">

# 🩸 Smart Emergency Blood Bank Management System

**Donor Registry, Blood Inventory & Emergency Request Management System.**
A clean, dark-themed web-based DBMS interface backed by a relational SQL schema (sql/schema.sql). Open it, manage records, and preview live SQL queries.

[Overview](#overview) · [ER Diagram](#er-diagram) · [Quick Start](#quick-start) · [Module Index](#module-index) · [Module Details](#module-details) · [Screenshots](#screenshots) · [Author](#author)

</div>

---

## Overview

**Smart Blood Bank DBMS** is a database-driven web application designed to streamline blood bank operations. It enables staff to register donors, track blood bag inventory with expiry dates, fulfill emergency hospital blood requests, and inspect simulated DBMS outputs through an interactive SQL Console.

---

## ER Diagram

The relational database schema consists of three core SQL tables: **donors**, **blood_units**, and **blood_requests**.

```mermaid
erDiagram
    DONORS {
        INT donor_id PK
        VARCHAR full_name
        VARCHAR blood_group
        INT age
        VARCHAR phone
        VARCHAR city
    }

    BLOOD_UNITS {
        INT bag_id PK
        INT donor_id FK
        VARCHAR blood_group
        INT volume_ml
        DATE collection_date
        DATE expiry_date
        VARCHAR status
    }

    BLOOD_REQUESTS {
        INT request_id PK
        VARCHAR hospital_name
        VARCHAR blood_group
        INT units_needed
        VARCHAR urgency
        VARCHAR status
    }

    DONORS ||--o{ BLOOD_UNITS : "donates"
```

> [!NOTE]
> Every screenshot shown in this README was captured directly from the running **Smart Blood Bank DBMS** web application.
> Make sure db1.png through db7.png are uploaded in the same root directory as this README.md so all images render properly on GitHub.

---

## Quick Start

**1. Clone the repository**

```bash
git clone https://github.com/NesaraGowda29/smart_blood_bank.git
cd smart_blood_bank
```

**2. Run the web application**

Open smart_blood_bank_dbms/index.html directly in any modern browser (Chrome, Edge, Firefox, etc.):

```bash
# On Windows
start smart_blood_bank_dbms/index.html

# On macOS
open smart_blood_bank_dbms/index.html

# On Linux
xdg-open smart_blood_bank_dbms/index.html
```

**3. Inspect or deploy the SQL schema (Optional)**

Import smart_blood_bank_dbms/sql/schema.sql into MySQL, PostgreSQL, or SQLite if you want to execute the relational schema in a standalone database server.

> [!TIP]
> You can restore the default sample donors, blood bags, and hospital requests at any time using the **Reset Sample Data** button on the Dashboard.

### Repository structure

```text
smart_blood_bank/
├── README.md
└── smart_blood_bank_dbms/
    ├── index.html                # Main application layout & navigation
    ├── css/
    │   └── style.css             # Dark-theme UI styling
    ├── js/
    │   └── app.js                # State management, CRUD & SQL preview
    └── sql/
        └── schema.sql            # Relational database schema
```

---

## Module Index

| # | Module | File / View | Core Idea | Interaction |
|--:|--------|-------------|-----------|-------------|
| 1 | Dashboard | index.html | KPI cards, live blood availability & recent requests | View / Reset |
| 2 | Donors | Donors tab | Register eligible donors (ages 18–65), filter & remove | Form + Table |
| 3 | Blood Units | Blood Units tab | Record donations, volume, collection & expiry dates | Form + Table |
| 4 | Requests | Requests tab | Submit hospital requests & issue units to fulfill them | Form + Action |
| 5 | SQL Console | SQL Console tab | Run preset SQL queries against simulated DBMS data | Dropdown + Run |
| 6 | Database Schema | sql/schema.sql | Relational tables (donors, blood_units, blood_requests) | SQL File |

---

## Module Details

Click any module to expand it.

### Core Application Views

<details>
<summary><b>1 · Dashboard Overview</b> &nbsp;·&nbsp; index.html</summary>

<br>

**What it does:** provides an at-a-glance operational summary of the blood bank.

**How it works**

* Displays 4 real-time KPI cards: **Registered Donors**, **Available Blood Units**, **Pending Requests**, and **Fulfilled Requests**.
* Renders a live availability grid for all 8 blood groups (A+, A-, B+, B-, AB+, AB-, O+, O-).
* Lists recent emergency blood requests with urgency and status badges.
* Includes a **Reset Sample Data** button to restore initial demo records.

**Screenshot**

![Dashboard Overview](db1.png)

</details>

<details>
<summary><b>2 · Donor Registry</b> &nbsp;·&nbsp; Donors Tab</summary>

<br>

**What it does:** manages the complete registry of eligible blood donors.

**How it works**

* Form captures **Full Name**, **Blood Group**, **Age (18–65)**, **Phone Number**, and **City**.
* Table displays all registered donors with a dropdown filter by blood group.
* Supports removing donor records directly from the table.

**Screenshot**

![Donor Registry](db2.png)

</details>

<details>
<summary><b>3 · Blood Bag Inventory</b> &nbsp;·&nbsp; Blood Units Tab</summary>

<br>

**What it does:** records incoming blood donations and tracks every stored blood bag.

**How it works**

* Links each recorded blood bag to a **Donor ID**, **Blood Group**, **Volume (ml)**, and **Collection Date**.
* Automatically calculates and displays the **Expiry Date** alongside the unit's **Status** (Available).

**Screenshot**

![Blood Bag Inventory](db3.png)

</details>

<details>
<summary><b>4 · Hospital Blood Requests</b> &nbsp;·&nbsp; Requests Tab</summary>

<br>

**What it does:** handles incoming emergency blood requests from hospitals and patients.

**How it works**

* Form captures **Hospital / Patient Name**, **Required Blood Group**, **Units Needed**, and **Urgency Level** (Critical, High, etc.).
* Pending requests include an **Issue Units** action button that updates the request status to Fulfilled (Completed).

**Screenshot**

![Hospital Blood Requests](db4.png)

</details>

### Interactive SQL Console

<details>
<summary><b>5 · SQL Console — Available Units by Blood Group</b></summary>

<br>

**SQL Query**

```sql
SELECT blood_group, COUNT(*) AS available_units
FROM blood_units
WHERE status = 'Available'
GROUP BY blood_group;
```

**What it does:** counts all currently available blood bags grouped by blood group.

**Screenshot**

![SQL Console - Available Units](db5.png)

</details>

<details>
<summary><b>6 · SQL Console — Eligible Donors Query</b></summary>

<br>

**SQL Query**

```sql
SELECT donor_id, full_name, blood_group, city
FROM donors
WHERE age BETWEEN 18 AND 65;
```

**What it does:** retrieves all registered donors within the eligible donation age range (18–65).

**Screenshot**

![SQL Console - Eligible Donors](db6.png)

</details>

<details>
<summary><b>7 · SQL Console — Pending Emergency Requests</b></summary>

<br>

**SQL Query**

```sql
SELECT request_id, hospital_name, blood_group, units_needed, urgency
FROM blood_requests
WHERE status = 'Pending';
```

**What it does:** lists all pending hospital blood requests that require immediate attention.

**Screenshot**

![SQL Console - Pending Requests](db7.png)

</details>

---

## Screenshots

| View | Preview |
|------|---------|
| **Dashboard Overview** | ![Dashboard](db1.png) |
| **Donor Registry** | ![Donors](db2.png) |
| **Blood Bag Inventory** | ![Blood Units](db3.png) |
| **Hospital Blood Requests** | ![Requests](db4.png) |
| **SQL Console — Availability** | ![SQL Availability](db5.png) |
| **SQL Console — Donors** | ![SQL Donors](db6.png) |
| **SQL Console — Pending Requests** | ![SQL Requests](db7.png) |

---

DEMO[]


## Author

**Nesara M Gowda**  
GitHub: [@NesaraGowda29](https://github.com/NesaraGowda29)

