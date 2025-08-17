/frontend/my-app
│── /src
│   ├── /assets                # Images, fonts, sounds
│   ├── /components            # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── QuizCard.tsx
│   │   ├── GameCard.tsx
│   │   ├── Loader.tsx
│   ├── /config                # App-wide configurations (Firebase, API keys)
│   │   ├── firebaseConfig.ts
│   │   ├── apiConfig.ts
│   ├── /contexts              # Global state management (Zustand/Redux/Context API)
│   │   ├── AuthContext.tsx
│   │   ├── GameContext.tsx
│   ├── /screens               # App screens (pages)
│   │   ├── HomeScreen.tsx
│   │   ├── LoginScreen.tsx
│   │   ├── QuizScreen.tsx
│   │   ├── MultiplayerLobby.tsx
│   │   ├── SettingsScreen.tsx
│   ├── /games                 # Modular game implementations
│   │   ├── /DeBuglt
│   │   │   ├── DeBuglt.tsx
│   │   │   ├── logic.ts
│   │   │   ├── styles.ts
│   │   ├── /Puzzle
│   │   │   ├── Puzzle.tsx
│   │   │   ├── logic.ts
│   │   │   ├── styles.ts
│   ├── /navigation            # React Router navigation
│   │   ├── AppNavigator.tsx
│   │   ├── AuthNavigator.tsx
│   ├── /services              # API calls, Firebase, WebSocket connections
│   │   ├── authService.ts
│   │   ├── gameService.ts
│   │   ├── multiplayerService.ts
│   ├── /store                 # Zustand/Redux store
│   │   ├── authSlice.ts
│   │   ├── gameSlice.ts
│   ├── App.tsx                 # Root component
│   ├── main.tsx                # Entry point (instead of index.js)
│── package.json
│── tsconfig.json               # TypeScript config
│── vite.config.ts              # If using Vite (recommended over CRA)
│── .gitignore
│── README.md


Backe


firestore().collection('codebase').add({
    time,
    correctanswer,
    createdAt,
})

const snapsot=firestore()
     .collection('codebase')
     .orderBy('createdAt',"asc/desc")
     .get();
     

