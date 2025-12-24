# Quick Fix: Install PostgreSQL Locally

## Steps to Install PostgreSQL on Windows:

1. **Download PostgreSQL:**
   - Go to: https://www.postgresql.org/download/windows/
   - Download the installer (latest version)

2. **Install:**
   - Run the installer
   - Set password to: `32101123Pp` (to match your .env file)
   - Keep default port: 5432
   - Remember the installation path

3. **Create Database:**
   After installation, open Command Prompt and run:
   ```cmd
   "C:\Program Files\PostgreSQL\16\bin\psql" -U postgres
   ```
   (Password: 32101123Pp)

   Then run these SQL commands:
   ```sql
   CREATE DATABASE charityappdb;
   \c charityappdb
   ```

4. **Import Schema:**
   ```cmd
   "C:\Program Files\PostgreSQL\16\bin\psql" -U postgres -d charityappdb -f "C:\Charity Locator\CharityApp\db\schema.sql"
   ```

5. **Restart your backend:**
   ```cmd
   cd "C:\Charity Locator\CharityApp\charity-backend"
   node app.js
   ```

This will take about 10-15 minutes.

