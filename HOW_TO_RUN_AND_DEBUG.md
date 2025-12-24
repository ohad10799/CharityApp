# How to Run and Debug CharityApp

## 🚀 QUICK START GUIDE

### Prerequisites
- Node.js installed (v14+)
- Git installed
- Your Supabase DATABASE_URL ready

---

## 🖥️ LOCAL DEVELOPMENT (Testing on Your Computer)

### Step 1: Setup Backend
Open a terminal (Command Prompt or PowerShell):

```cmd
cd "C:\Charity Locator\CharityApp\charity-backend"

REM Install dependencies (first time only)
npm install

REM Create .env file with your database connection
echo DATABASE_URL=your_supabase_connection_string_here > .env

REM Start the backend server
node app.js
```

**Expected output:**
```
Connected to Database Successfully!
Server running on port 3000
```

✅ Backend is now running at: `http://localhost:3000`

---

### Step 2: Setup Frontend
Open a **NEW** terminal window (keep backend running):

```cmd
cd "C:\Charity Locator\CharityApp\charity-frontend"

REM Install dependencies (first time only)
npm install

REM Start the React development server
npm start
```

**Expected output:**
```
Compiled successfully!
Local: http://localhost:3000
```

✅ Frontend will open automatically in your browser at: `http://localhost:3000`

**Note:** If both try to use port 3000, React will ask if you want to use port 3001 instead. Say YES.

---

### Step 3: Test the New Features

1. **Visit Homepage:** `http://localhost:3000`
2. **Click:** "ניהול פריטים" (Items Management button)
3. **You should see:** Items Management page with search bar and table

**Test These Actions:**

✅ **Search Items:**
- Type "laptop" in search box
- Select a category
- Click "Search"

✅ **Add New Item:**
- Click "+ Add New Item"
- Fill in:
  - Charity ID: 1 (or any charity ID from your database)
  - Title: "Test Laptop"
  - Summary: "Dell Inspiron"
  - Category: "Electronics"
- Click "Create Item"
- Should see success message and item appears in list

✅ **Edit Item:**
- Click "Edit" on any item
- Change the title
- Click "Update Item"
- Changes appear immediately

✅ **Delete Item:**
- Click "Delete" on any item
- Confirm the dialog
- Item disappears from list

---

## 🐛 DEBUGGING TIPS

### Backend Debugging

**Check if backend is running:**
```cmd
curl http://localhost:3000/api/items
```

**Common Issues:**

❌ **"Error acquiring client"**
- **Fix:** Check your DATABASE_URL in .env file
- Make sure it includes `?ssl=true` or similar

❌ **"Port 3000 already in use"**
- **Fix:** Close other apps using port 3000, or change PORT in app.js

❌ **"Cannot find module './routes/items'"**
- **Fix:** Make sure items.js file exists in routes folder

**View Backend Logs:**
- Watch the terminal where `node app.js` is running
- All errors will appear there

### Frontend Debugging

**Open Browser DevTools:**
- Press `F12` or right-click → Inspect
- Go to "Console" tab

**Common Issues:**

❌ **"Failed to fetch"**
- **Fix:** Backend not running. Start backend first.
- Check if `http://localhost:3000/api/items` works in browser

❌ **Blank page**
- **Fix:** Check Console for errors
- Look for red error messages

❌ **"Module not found: ItemsPage"**
- **Fix:** Make sure all new files are saved in correct folders

**Network Tab Debugging:**
- Press F12 → "Network" tab
- Click "Search" or "Add Item"
- See all API calls
- Click on any call to see request/response

---

## ☁️ DEPLOYING TO RENDER (Live Website)

Your app should already be deployed if you set up Render before. Now you need to push the new code.

### Step 1: Commit and Push to GitHub

```cmd
cd "C:\Charity Locator\CharityApp"

REM Add all new files
git add .

REM Commit changes
git commit -m "Add items CRUD feature - search, add, edit, delete items"

REM Push to GitHub (this triggers Render deployment)
git push origin main
```

### Step 2: Wait for Render to Deploy

1. **Go to:** https://dashboard.render.com
2. **Check your services:**
   - Backend service: Will show "Deploying..."
   - Frontend service: Will show "Deploying..."
3. **Wait:** Usually takes 2-5 minutes

### Step 3: Test Live Website

Once deployed (status shows "Live"):

**Backend URL:** `https://your-backend-name.onrender.com`
**Frontend URL:** `https://your-frontend-name.onrender.com`

**Test API directly:**
```cmd
curl https://your-backend-name.onrender.com/api/items
```

**Test Frontend:**
1. Visit your frontend URL
2. Click "ניהול פריטים"
3. Test add/edit/delete items

---

## 🔍 CHECKING LOGS ON RENDER

### Backend Logs
1. Go to Render Dashboard
2. Click your backend service
3. Click "Logs" tab
4. Should see: "Server running on port..."

### Frontend Logs
1. Go to Render Dashboard
2. Click your frontend service
3. Click "Logs" tab
4. Should see: "Build successful"

---

## ⚙️ ENVIRONMENT VARIABLES

### Backend (Render Dashboard)
Make sure these are set:
- `DATABASE_URL` = Your Supabase connection string

### Frontend (Render Dashboard)
Make sure these are set:
- `REACT_APP_API_URL` = Your backend URL (e.g., https://charity-backend.onrender.com)

**To change:**
1. Render Dashboard → Service → Environment
2. Add/Edit variable
3. Click "Save"
4. Service auto-redeploys

---

## 📱 WHAT IF IT'S NOT WORKING?

### Checklist:

1. ✅ **Backend running?** - Visit backend-url/api/items in browser
2. ✅ **Database connected?** - Check backend logs for "Connected to Database"
3. ✅ **CORS enabled?** - Should be (we have `app.use(cors())`)
4. ✅ **Frontend pointing to backend?** - Check REACT_APP_API_URL
5. ✅ **Items table exists?** - Check Supabase dashboard

### Still stuck?

**Check these files exist:**
```
charity-backend/routes/items.js ✓
charity-frontend/src/pages/ItemsPage.jsx ✓
charity-frontend/src/components/ItemForm.jsx ✓
```

**Test each endpoint manually:**
```cmd
REM GET items
curl http://localhost:3000/api/items

REM POST item
curl -X POST http://localhost:3000/api/items -H "Content-Type: application/json" -d "{\"charityId\":1,\"title\":\"Test\"}"
```

---

## 🎯 UNDERSTANDING THE FLOW

When you click "Add Item":

1. **Frontend** (ItemsPage.jsx): Shows modal form
2. **Frontend** (ItemForm.jsx): You fill in fields
3. **Frontend** (api.js): Sends POST request to backend
4. **Backend** (items.js): Receives request
5. **Backend** (db.js): Connects to Supabase
6. **Supabase**: Inserts row in items table
7. **Backend**: Returns new item
8. **Frontend**: Shows success message, refreshes list

---

## 💡 PRO TIPS

1. **Always start backend before frontend**
2. **Keep terminals open to see errors**
3. **Use browser DevTools Console (F12)**
4. **Check Network tab to see API calls**
5. **Test locally before deploying to Render**


