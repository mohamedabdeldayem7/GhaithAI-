# GhaithAI — Frontend

The frontend of GhaithAI is a modern Single Page Application (SPA) built with **Angular 21** using standalone components and Tailwind CSS / Bootstrap.

## Prerequisites

- [Node.js](https://nodejs.org/) (v20 or later)
- npm (v11 or later)
- [Angular CLI](https://angular.io/cli) (`npm install -g @angular/cli`)

## Configuration

Update the `environment.ts` and `environment.development.ts` files located in `src/environments/` to point to your backend API.

```typescript
export const environment = {
  production: false,
  apiUrl: 'https://localhost:7119/api',
  hubUrl: 'https://localhost:7119',
  clientId: 'YOUR_GOOGLE_OAUTH_CLIENT_ID',
  stripePublicKey: 'YOUR_STRIPE_PUBLIC_KEY'
};
```

## Getting Started

1. **Install dependencies**:
   ```bash
   cd GhaithAI.Frontend
   npm install
   ```

2. **Run the development server**:
   ```bash
   ng serve
   ```
   Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Core Features Implemented

- **WebRTC**: Peer-to-peer connection for clinical sessions using `RTCPeerConnection` with SignalR acting as the signaling server.
- **Audio Recording**: Captures local audio using `MediaRecorder` for AssemblyAI transcription.
- **Real-time Updates**: Uses SignalR for chat, notifications, and WebRTC signaling.
- **Guards & Interceptors**: Role-based access control (`AuthGuard`, `ClinicianGuard`, `AdminGuard`) and centralized HTTP error handling.
