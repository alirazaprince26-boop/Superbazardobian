# Super Bazar Dobain — Android app starter

A mobile-first local marketplace app starter using React + Vite + Capacitor. It is designed to be packaged as an Android app; it is not configured as a hosted website.

## Included in this starter

- Red / white / gold Super Bazar Dobain branding
- Mobile-first home screen
- Manual-only area picker (no GPS/location permission requested)
- Areas: Dobian, Swabi, Yar Hussain, Shwa Adda, Bazrgi, Sara China, Haryan, Nazar, Ismaila, Turlandi, Other Areas
- Buy & Sell listing screens
- Hire Worker screen
- Local services and booking UI
- Property listing UI
- Categories, chat UI, membership UI, AI assistant UI
- Draft listing form
- Firebase Phone OTP and Google sign-in integration points

## Important status

This is the first **UI/source-code starter**, not a finished production marketplace. Sample listings are local demo data. Shared database, live chat, publishing listings, booking confirmation, payments/membership billing, AI responses, admin authorization, image uploads, push notifications and moderation still need backend implementation and testing.

Firebase authentication code is included, but it will not work until you add your Firebase web-app configuration in `src/firebase.js` and enable Phone and Google providers in Firebase Console. Phone authentication also needs its supported reCAPTCHA setup and Android SHA fingerprints as required by Firebase.

## Build as an Android app

Requirements: Node.js 20+, Android Studio, Android SDK, Java version supported by your installed Android Gradle Plugin.

```bash
npm install
npm run build
npx cap add android
npx cap sync android
npx cap open android
```

In Android Studio, wait for Gradle sync, select a device or emulator, then Run. To create an APK, use **Build > Build Bundle(s) / APK(s) > Build APK(s)**.

After changing the React app:

```bash
npm run android:sync
```

## Firebase setup

1. Open Firebase Console and select your project.
2. Add/register an Android app with application ID `pk.superbazardobain.app`.
3. Add/register a Web app and copy its config into `src/firebase.js`.
4. In Authentication > Sign-in method, enable Phone and Google.
5. Configure the Android SHA-1/SHA-256 fingerprints as required by Firebase.
6. Test OTP and Google sign-in on a real Android device.

Do not put Firebase Admin SDK service-account credentials in this app.

## Before public launch

- Implement Firestore/Storage security rules and backend data models.
- Implement role-based admin panel and seller/worker verification.
- Add abuse reporting, listing moderation and privacy/terms pages.
- Implement real chat, booking, payments and membership entitlement checks.
- Test low-end Android devices, OTP quotas, offline states and accessibility.
- Confirm business policies, pricing, refund rules and local operating procedures.


## Book a Ride (UI added)
The app now includes a Book a Ride screen with Car, Bike, and Car with Driver choices; manual pickup/drop-off; date, time, passenger count and optional notes; and a local on-device request history. It deliberately does not use GPS. Ride requests are currently saved only in the running app session/device UI; live driver matching, driver registration, notifications, payments and shared booking storage still require Firebase/backend implementation.
