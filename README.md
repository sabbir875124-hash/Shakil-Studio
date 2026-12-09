# অ্যাপ ডাউনলোড ওয়েবসাইট (GitHub + Vercel)

## ফাইল স্ট্রাকচার
```
package.json
index.html      → পাবলিক সাইট
admin.html      → অ্যাডমিন প্যানেল
style.css
api/
  _auth.js  login.js  verify.js  config.js  save.js  upload.js
```

## ডিপ্লয় করার ধাপ
1. সব ফাইল একটি GitHub রিপোজিটরিতে আপলোড করুন (`api` ফোল্ডারসহ)।
2. vercel.com → **Add New Project** → ওই রিপোজিটরি Import করুন → Deploy।
3. Vercel প্রজেক্টে **Storage** ট্যাবে যান → **Create → Blob** → প্রজেক্টের সাথে Connect করুন
   (এতে `BLOB_READ_WRITE_TOKEN` নিজে থেকেই যুক্ত হবে)।
4. **Settings → Environment Variables** এ যোগ করুন:
   - Name: `ADMIN_PASSWORD`
   - Value: `nurulislam875124@#34.` (শেষের ডটসহ)
5. **Deployments → Redeploy** করুন।

## ব্যবহার
- সাইটের উপরে বামে **⋮** চাপুন → **অ্যাডমিন লগইন** → পাসওয়ার্ড দিন।
- অ্যাডমিন প্যানেলে নাম, বর্ণনা, লোগো, ব্যানার ও APK দিয়ে **পাবলিশ** চাপুন।
- APK সর্বোচ্চ 500MB।
