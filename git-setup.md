# GitHub Deployment Manual Steps

**App complete!** Push to GitHub:

1. **Init Git:**
```
git init
git add .
git commit -m "Complete To-Do fullstack app by BLACKBOXAI"
```

2. **Remote (replace YOUR_USERNAME/todo-app):**
```
git remote add origin https://github.com/YOUR_USERNAME/todo-app.git
git branch -M main
git push -u origin main
```

3. **Create repo first:** github.com/new → "todo-app"

**Deploy live (free):**
- Render.com: Connect GitHub repo → Build: `npm install` → Start: `npm start`
- Railway.app: Same
- Vercel: Frontend only

**Local run:** `npm run dev` → localhost:5000

Done! Repo ready 🚀
