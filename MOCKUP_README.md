# Frontend Mockup - Berliner Basement BnB

## Overview
This is a **fully functional frontend mockup** that works completely without a backend. Perfect for demos, screenshots, and shareholder presentations!

## What's Working

### ✅ Fully Functional Features
- **Home Page** with hero section and featured listings
- **Explore Page** with 20+ listings, filters, search, and sorting
- **Listing Detail Pages** with complete information
- **User Profile Pages** with reviews and listings
- **Inbox/Messaging** with conversations and messages
- **List Your Space** form with successful submissions
- **Account Settings** page
- **All navigation** between pages

### 🎭 Mock Data Includes
- **20 diverse listings** across Berlin neighborhoods
  - Living spaces, workspaces, studios, storage, fitness, workshops, event spaces
  - Prices ranging from €180-€1200/month
  - Realistic ratings and reviews
- **5 mock users/hosts** with profiles and bios
- **3 active conversations** with message history
- **Auto-logged in user** ("Demo User") for testing all features

## How to Run

### Development Mode (Frontend Only - Recommended for Mockup)
```bash
npm run dev:mockup
```
Then open your browser to `http://localhost:5173`

**Note:** This runs just the frontend with mock data (no Docker, no backend needed!)

### Build for Screenshots
```bash
npm run build
npm run preview
```

## Taking Screenshots

### Best Pages for Screenshots

1. **Home Page (/)** - Shows the hero and featured listings
2. **Explore Page (/explore)** - Shows all 20 listings with filters
3. **Listing Detail (/listing/1 through /listing/20)** - Show individual listings
4. **User Profile (/profile/1, /profile/2, etc.)** - Show host profiles
5. **Inbox (/inbox)** - Shows messaging system
6. **List Your Space (/list-your-space)** - Shows the listing form

### Tips for Best Screenshots
- Use full-width browser window for desktop screenshots
- Try different filter combinations on Explore page
- The messaging interface works - you can actually send messages!
- Try submitting the "List Your Space" form - it will redirect to Explore after success

## How It Works

### No Backend Required
All data is stored in `/src/data/mockData.ts` and the mock API in `/src/lib/api.ts` simulates network delays for realism.

### Auto-Login
The app automatically logs you in as "Demo User" so you can see all features immediately, including:
- Inbox with 3 conversations
- Ability to send messages
- Create new listings

### Persistent During Session
Changes you make (sending messages, creating listings) persist during your browser session but reset when you refresh the page.

## Key Files

- **`src/data/mockData.ts`** - All mock data (listings, users, conversations)
- **`src/lib/api.ts`** - Mock API implementations
- **`src/App.tsx`** - Auto-login configuration
- **`src/hooks/useListings.ts`** - Listings data hook
- **`src/pages/Explore.tsx`** - Explore page with filters
- **`src/pages/Inbox.tsx`** - Messaging interface

## Customization

### Adding More Listings
Edit `/src/data/mockData.ts` and add more entries to the `mockListings` array.

### Changing the Logged-In User
Edit `/src/data/mockData.ts` and modify the `currentUser` object.

### Adding More Conversations
Edit `/src/data/mockData.ts` and add more entries to `mockConversations` and `mockMessages`.

## Deployment for Demos

Since this is a pure frontend app, you can deploy it to:
- **Netlify** - Just drag and drop the `dist` folder after `npm run build`
- **Vercel** - Connect to your Git repo
- **GitHub Pages** - Static hosting from your repository

## Notes for Shareholders

This mockup demonstrates:
- ✅ Modern, professional UI with shadcn-ui components
- ✅ Fully responsive design (mobile, tablet, desktop)
- ✅ Complete user flows from browsing to messaging
- ✅ Rich filtering and search capabilities
- ✅ Professional listing presentations
- ✅ Working messaging system
- ✅ User profile system with reviews

The backend integration is straightforward - the mock API in `/src/lib/api.ts` shows exactly what endpoints are needed.

## Support

For any questions about the mockup, refer to:
- `CLAUDE.md` - Development guide
- `README.md` - Project overview
- Component documentation in `/src/components/`

---

**Ready for your shareholder presentation!** 🎉
