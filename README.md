<p align="center"><img src="assets/icon.png" width="112" alt="Runify icon"></p>

<h1 align="center">Runify</h1>
<p align="center"><b>Running tracker with goals, races, music and an AI coach.</b><br>
Flutter · Android · Galaxy Watch · 25 languages</p>

<p align="center">
  <a href="https://runify-alvin.vercel.app">Website</a>
</p>

<p align="center"><img src="promo.gif" width="720" alt="Runify promo"></p>

> 🇮🇩 Aplikasi pelacak lari dan olahraga: rekam rute GPS di peta, bangun kebiasaan dan target, ikuti lomba, dengarkan musik, dan dapatkan saran dari AI coach. Tersedia dalam 25 bahasa.

## About

Runify records running, walking, cycling and hiking sessions on a live map. It turns them into goals, habits and analytics, with an AI coach on top. The app syncs to the cloud, works with Galaxy Watch and Health Connect, and offers a premium tier through in-app purchase.

This repository is a public showcase. The source code is kept in a private repository (see [Source code](#source-code)).

## Features

- **Workout tracking:** running, walking, cycling and hiking, with a live GPS route on Mapbox, plus pace, distance, calories and a route snapshot to share.
- **Map settings:** street, satellite and outdoor styles, 3D buildings, live location visibility and a music overlay.
- **Goals and habits:** daily habits, distance goals, streaks and a success rate.
- **Analytics and AI coach:** an overview, workout history, and AI coaching tips from a server-side function.
- **Races:** discover upcoming track-and-field and running events and bookmark them.
- **Music:** local music plus a Spotify connection while you run.
- **Social:** clubs, a feed, a leaderboard and a heatmap.
- **Wearables and health:** a Galaxy Watch / Wear OS companion and Health Connect.
- **Premium:** subscriptions through Samsung in-app purchase, with web checkout handled by server-side payment functions.
- **25 languages** with RTL layouts (Arabic, Persian), plus dark mode and full personalization.

## Previews

| | |
|---|---|
| ![](assets/previews/preview-1.png) | ![](assets/previews/preview-2.png) |
| ![](assets/previews/preview-3.png) | ![](assets/previews/preview-4.png) |
| ![](assets/previews/preview-5.png) | ![](assets/previews/preview-6.png) |

## Screenshots

Current build, guest account with no recorded activity yet.

<p>
<img src="assets/screenshots/app-login.png" width="180">
<img src="assets/screenshots/app-home.png" width="180">
<img src="assets/screenshots/app-stats.png" width="180">
<img src="assets/screenshots/app-run.png" width="180">
<img src="assets/screenshots/app-profile.png" width="180">
</p>

## Tech stack

| Area | Stack |
|---|---|
| App | Flutter, Dart, Provider |
| Maps and location | Mapbox Maps, Geolocator, Geocoding |
| Backend | Supabase (Auth, Postgres with RLS, Edge Functions) |
| AI | Supabase Edge Function for coaching and food recognition |
| Payments | Samsung In-App Purchase, server-side payment functions |
| Health and wearables | Health Connect, Wear OS / Galaxy Watch companion |
| Monitoring | Firebase Analytics and Crashlytics |
| Localization | Flutter gen-l10n, 25 locales including RTL |

## Documentation

- [Documentation](docs/README.md): features, platforms and how to try it
- [Changelog](CHANGELOG.md): what changed and when

## Source code

The code lives in a private repository. Here is a snapshot of it on GitHub:

<img src="assets/source/private-repo.png" alt="Private repository on GitHub" width="760">

Access to the source can be arranged on request.

## Author

**Alvin Ahmad** · [github.com/qalvinahmad](https://github.com/qalvinahmad)
