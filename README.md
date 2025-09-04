
# Little Lemon Food Ordering App (Capstone)

This app implements the rubric requirements:
- **Onboarding** (first run) collects personal details (first name, last name, email).
- **Home** screen has a **hero section** (description + image) and a **search bar**, plus a **menu list** with summarized items.
- **Profile** screen shows details from onboarding, **persists across restarts** via AsyncStorage, and includes **Log out** to clear data.
- **Stack navigation** with back behavior is implemented.

## Run
```bash
npm install
npm run start
```
Open in emulator or Expo Go.

## Structure
- `navigation/RootNavigator.js` — stack navigation (Onboarding -> Home -> Profile)
- `screens/OnboardingScreen.js` — collects user details
- `screens/HomeScreen.js` — hero + search + menu list
- `screens/ProfileScreen.js` — shows saved details; logout clears data
- `data/menu.json` — sample menu data
- `assets/logo.png`, `assets/hero.jpg` — placeholders
- `design/wireframe-home.jpg` — exported wireframe image (see below)

## Wireframe
A JPG of the **Home screen wireframe** is included at `design/wireframe-home.jpg`. Replace with your own Figma export if desired.

## Improvement ideas
- Add real images for menu items and categories
- Category filters and price sorting
- Detail screen for each menu item; add to cart
- Persisted theme and accessibility improvements
