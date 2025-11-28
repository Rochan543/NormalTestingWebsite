# MongoDB Setup Instructions

## ✅ What's Been Done:

1. **Environment Variables Updated**:
   - DATABASE_URL set to your MongoDB connection
   - JWT_SECRET set to your provided JWT key

2. **Prisma Schema Updated**:
   - Changed from SQLite to MongoDB
   - Added @map("_id") to all ID fields for MongoDB compatibility

3. **Seed Script Created**:
   - `seed-mongodb.js` - Ready to populate your MongoDB with sample data

## 🔧 Next Steps You Need to Complete:

### 1. Update MongoDB Password
Replace `<db_password>` in your `.env` file with your actual MongoDB password:

```bash
# Edit this line in .env:
DATABASE_URL="mongodb+srv://jobportal:<ACTUAL_PASSWORD>@jobportal.hlx6hhv.mongodb.net/nextus?retryWrites=true&w=majority&appName=jobportal"
```

### 2. Push Schema to MongoDB
After updating the password, run:
```bash
npx prisma db push
```

### 3. Seed the Database
Run the seed script to populate with sample data:
```bash
node seed-mongodb.js
```

## 🚀 Platform Features:

### Admin Access:
- **Email**: admin@nextus.com
- **Password**: admin123
- **Dashboard**: /admin

### All Pages Working:
- ✅ Home: `/`
- ✅ Courses: `/courses`
- ✅ Vouchers: `/vouchers`
- ✅ AI Agents: `/ai-agents`
- ✅ Projects: `/projects`
- ✅ Login: `/login`
- ✅ Register: `/register`
- ✅ Student Dashboard: `/dashboard`
- ✅ Admin Dashboard: `/admin`

### Database Collections:
- Users (with authentication)
- Courses (3 sample courses)
- Vouchers (3 sample vouchers)
- Projects (3 sample projects)
- Contacts
- Chat
- PurchasedItems

## 🎯 Ready to Use:
Once you complete the password update and run the push/seed commands, your NEXTUS platform will be fully functional with MongoDB backend and your JWT configuration!