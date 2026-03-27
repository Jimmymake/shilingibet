# ShilingiBet - Process Flow Documentation

This document outlines the key user flows and processes within the ShilingiBet betting platform.

---

## Table of Contents

1. [User Authentication Flow](#user-authentication-flow)
2. [Deposit Flow](#deposit-flow)
3. [Withdrawal Flow](#withdrawal-flow)
4. [Game Playing Flow](#game-playing-flow)
5. [Sports Betting Flow](#sports-betting-flow)
6. [Site Navigation Flow](#site-navigation-flow)
7. [Payment Status Check Flow](#payment-status-check-flow)

---

## User Authentication Flow

### Registration & Verification

```mermaid
flowchart TD
    A[User visits /register] --> B[Enter Phone & Password]
    B --> C[Optional: Enter Referral Code]
    C --> D[Accept Terms & Conditions]
    D --> E[Submit Registration]
    E --> F{API Response}
    F -->|Success| G{User isActive?}
    F -->|Error| H[Show Error Toast]
    H --> B
    G -->|Yes| I[Store Token & User Data]
    G -->|No| J[Navigate to /verify]
    I --> K[Navigate to Homepage]
    J --> L[Enter 6-digit OTP]
    L --> M[Submit OTP]
    M --> N{OTP Valid?}
    N -->|Yes| O[Store Token & User Data]
    N -->|No| P[Show Error - Resend Available]
    P --> Q{Resend Timer > 0?}
    Q -->|Yes| R[Wait for Timer]
    Q -->|No| S[Resend OTP]
    S --> L
    O --> K
    R --> L
```

### Login Flow

```mermaid
flowchart TD
    A[User visits /login] --> B[Enter Phone & Password]
    B --> C[Submit Login]
    C --> D{API Response}
    D -->|Success| E[Store Token & User Data]
    D -->|Error| F[Show Error Toast]
    F --> B
    E --> G{Banner Available?}
    G -->|Yes| H[Show Banner Popup]
    G -->|No| I[Navigate to Homepage]
    H --> I
```

---

## Deposit Flow

### Mobile Money Deposit

```mermaid
flowchart TD
    A[User clicks Deposit] --> B[Navigate to /deposit]
    B --> C[Select Mobile Money Tab]
    C --> D[Enter Amount or Select Preset]
    D --> E[View Summary: Amount - 5% Tax]
    E --> F[Click Pay KES X]
    F --> G[API: wallet/deposit]
    G --> H{Response}
    H -->|Success| I[Show Toast: Check Phone]
    H -->|Error| J[Show Error Toast]
    J --> D
    I --> K[Navigate to /callback/:txnID]
    K --> L[PaymentView Component]
    L --> M[Poll Status Every 5s]
    M --> N{Status?}
    N -->|Pending| M
    N -->|Success| O[Show Success + Transaction Code]
    N -->|Failed| P[Show Failed Message]
    O --> Q[User Clicks Continue]
    P --> R[User Clicks Try Again]
    Q --> S[Navigate Back to Homepage]
    R --> B
```

### Crypto Deposit (USDT)

```mermaid
flowchart TD
    A[User clicks Deposit] --> B[Navigate to /deposit]
    B --> C[Select Crypto Tab]
    C --> D[View USDT Address]
    D --> E[Copy Address]
    E --> F[Send USDT from Binance]
    F --> G[Enter Transaction ID]
    G --> H[Click Complete Transaction]
    H --> I[API: /api/v1/wallet/crypto/deposit]
    I --> J{Response Status}
    J -->|confirmed| K[Show Success: Amount + Reward]
    J -->|waiting_confirmation| L[Show Error: Try Again Later]
    J -->|already used| M[Show: Already Processed]
    J -->|Error| N[Show Error Toast]
    K --> O[Clear Transaction ID]
    L --> G
    M --> O
    N --> G
    O --> P[Balance Updated]
```

---

## Withdrawal Flow

```mermaid
flowchart TD
    A[User clicks Withdraw] --> B[Navigate to /withdraw]
    B --> C[View Balance]
    C --> D[Enter Withdrawal Amount]
    D --> E{Validation}
    E -->|Amount < 100| F[Error: Min KES 100]
    E -->|Amount > Balance| G[Error: Insufficient Balance]
    E -->|Valid| H[Click Withdraw]
    F --> D
    G --> D
    H --> I[API: wallet/createIssueKey]
    I --> J{Key Created?}
    J -->|Yes| K[API: wallet/withdraw/:issueKey]
    J -->|No| L[Show Error]
    L --> D
    K --> M{Response}
    M -->|Success| N[Navigate to /withdraw/callback/:id]
    M -->|Error| O[Show Error Toast]
    O --> D
    N --> P[WithdrawView Component]
    P --> Q[Poll Status Every 5s]
    Q --> R{Status?}
    R -->|Pending| Q
    R -->|Success| S[Show Success Message]
    R -->|Failed| T[Show Failed Message]
    S --> U[Balance Updated]
    T --> V[User Can Retry]
    V --> B
```

---

## Game Playing Flow

### Game Selection & Launch

```mermaid
flowchart TD
    A[User on Homepage] --> B{Browse Games}
    B --> C[View Game Categories]
    C --> D[Select Game]
    D --> E{User Logged In?}
    E -->|No| F[Redirect to /login]
    E -->|Yes| G{Game Provider}
    F --> A
    G -->|Spribe| H[Navigate to /playGame/:gameAlias]
    G -->|Imoon| I[Navigate to /imoon/:gameID]
    G -->|Turbo| J[Navigate to /turbo/:gameAlias]
    G -->|Elbet| K[Navigate to /elbet/:gameAlias/:gameID]
    G -->|BGaming| L[Navigate to /bgaming/:identifier]
    G -->|KA Gaming| M[Navigate to /kagaming/:gameId]
    G -->|Aviatrix| N[Navigate to /aviatrix]
    G -->|Sports| O[Navigate to /sports]
    
    H --> P[API: session/createGameSession]
    I --> Q[API: imoon/launchGame]
    J --> R[API: turbo/launch]
    K --> S[API: elbet/launch]
    L --> T[API: bgaming/launch]
    M --> U[API: kagaming/launch]
    N --> V[API: aviatrix/game/url]
    O --> W[External: backend.wekabet.bet]
    
    P --> X{Launch URL Received?}
    Q --> X
    R --> X
    S --> X
    T --> X
    U --> X
    V --> X
    W --> X
    
    X -->|Yes| Y[Load Game in Iframe]
    X -->|No| Z[Show Error]
    Y --> AA[User Plays Game]
    Z --> D
```

### Game Provider Routes

| Provider | Route Pattern | Launch API Endpoint |
|----------|--------------|---------------------|
| Spribe | `/playGame/:gameAlias` | `session/createGameSession` |
| Imoon | `/imoon/:gameID` | `imoon/launchGame` |
| Turbo | `/turbo/:gameAlias` | `turbo/launch` |
| Elbet | `/elbet/:gameAlias/:gameID` | `elbet/launch` |
| BGaming | `/bgaming/:identifier` | `bgaming/launch` |
| KA Gaming | `/kagaming/:gameId` | `kagaming/launch` |
| Aviatrix | `/aviatrix` | `aviatrix/game/url` |
| Sports | `/sports` | External API |

---

## Sports Betting Flow

```mermaid
flowchart TD
    A[User Views Top Matches] --> B[Select Sport Filter]
    B --> C[Football Selected by Default]
    C --> D[View Match List]
    D --> E{User Logged In?}
    E -->|No| F[Show Login Prompt]
    E -->|Yes| G[Click Match]
    F --> H[Redirect to /login]
    H --> I[After Login, Return to Matches]
    I --> G
    G --> J[Add to Bet Slip]
    J --> K[Right Sidebar: Bet Slip]
    K --> L[Select Odds]
    L --> M[Enter Stake Amount]
    M --> N[Place Bet]
    N --> O{Bet Successful?}
    O -->|Yes| P[Balance Deducted]
    O -->|No| Q[Show Error]
    P --> R[Bet Confirmed]
    Q --> M
```

---

## Site Navigation Flow

### Overall Layout Structure

```mermaid
flowchart TD
    A[App Entry: App.jsx] --> B{DashboardLayout?}
    B -->|Yes| C[DashboardLayout Component]
    B -->|No| D[Auth Pages: Login/Register/Verify]
    
    C --> E[DownloadBanner - Mobile Only]
    E --> F[Navbar - Top]
    F --> G[Main Layout: Flex Row]
    G --> H[Left Sidebar - Desktop]
    G --> I[Main Content - Outlet]
    G --> J[Right Bet Slip - Desktop]
    
    I --> K{Current Route}
    K -->|/| L[Homepage]
    K -->|/deposit| M[Deposit Page]
    K -->|/withdraw| N[Withdraw Page]
    K -->|/profile| O[Profile Page]
    K -->|/casino/*| P[Casino Layout]
    K -->|/playGame/*| Q[Game Launcher]
    K -->|/sports| R[Sports Launcher]
    
    P --> S[Popular/Slots/Crash/Roulette/Casino/Spins]
    
    C --> T[BottomNav - Mobile Only]
    C --> U[Modals: Search/AppDownload]
    C --> V[ChatSidebar - Right Overlay]
```

### Navigation Menu Structure

```mermaid
flowchart LR
    A[Sidebar Menu] --> B[Lobby - Homepage]
    A --> C[Games Section]
    C --> D[Aviator]
    C --> E[Sports]
    C --> F[Aviatrix]
    C --> G[Popular]
    C --> H[Crash]
    C --> I[Slots]
    C --> J[Roulette]
    C --> K[Casino]
    C --> L[Spins]
    A --> M[Wallet Section]
    M --> N[Deposit]
    M --> O[Withdraw]
    A --> P[Live Support]
```

---

## Payment Status Check Flow

### Deposit Status Polling

```mermaid
flowchart TD
    A[User Redirected to /callback/:txnID] --> B[PaymentView Component Mounts]
    B --> C[Start Polling Interval]
    C --> D[API: wallet/checkDepositStatus]
    D --> E{Status Response}
    E -->|Pending| F[Wait 5 seconds]
    E -->|Success| G[Show Success UI]
    E -->|Failed| H[Show Failed UI]
    F --> D
    G --> I[Display Transaction Code]
    G --> J[Invalidate Balance Query]
    H --> K[Show Error Message]
    I --> L[User Clicks Continue]
    K --> M[User Clicks Try Again]
    L --> N[Navigate Back]
    M --> O[Navigate to Deposit]
    
    B --> P[Set 60s Timeout]
    P --> Q[Stop Polling After 1 Minute]
    Q --> R[Show Timeout Message]
```

### Withdrawal Status Polling

```mermaid
flowchart TD
    A[User Redirected to /withdraw/callback/:id] --> B[WithdrawView Component]
    B --> C[Start Polling Interval]
    C --> D[API: wallet/checkDepositStatus]
    D --> E{Status Response}
    E -->|Pending| F[Wait 5 seconds]
    E -->|Success| G[Show Success]
    E -->|Failed| H[Show Failed]
    E -->|409 - Too Many Requests| I[Show Rate Limit Error]
    F --> D
    G --> J[Balance Updated]
    H --> K[User Can Retry]
    I --> K
    K --> L[Navigate to Withdraw Page]
```

---

## Component Hierarchy

### Main Application Structure

```
App.jsx
├── DashboardLayout (Main Shell)
│   ├── DownloadBanner (Mobile)
│   ├── Navbar (Top)
│   ├── Sidebar (Left - Desktop)
│   ├── Main Content (Outlet)
│   │   ├── Homepage (/)
│   │   │   ├── GameCategories (Carousel)
│   │   │   ├── GameCategoryTabs
│   │   │   ├── PromoBanner
│   │   │   ├── Popular Games Grid
│   │   │   ├── TopMatches (Football API)
│   │   │   ├── LeaderboardSection
│   │   │   └── Footer
│   │   ├── Deposit (/deposit)
│   │   ├── Withdraw (/withdraw)
│   │   ├── Profile (/profile)
│   │   └── Game Launchers (/playGame/*, /turbo/*, etc.)
│   ├── BetSlip (Right - Desktop)
│   ├── BottomNav (Mobile)
│   ├── SearchModal
│   ├── AppDownloadPopup
│   └── ChatSidebar
└── Auth Pages (Login, Register, Verify)
```

---

## API Endpoints Reference

### Authentication
- `POST /user/login` - User login
- `POST /user/register` - User registration
- `POST /user/activate` - OTP verification
- `POST /user/resend-otp` - Resend OTP

### Payments
- `POST /wallet/deposit` - Mobile money deposit
- `POST /wallet/withdraw/:issueKey` - Withdrawal
- `POST /wallet/createIssueKey` - Create withdrawal key
- `POST /wallet/checkDepositStatus` - Check transaction status
- `POST /api/v1/wallet/crypto/deposit` - Crypto deposit verification
- `GET /user/getUserBalance` - Get user balance
- `GET /user/getUserTransactions` - Transaction history

### Games
- `GET /spribe/getGames` - Get Spribe games
- `GET /imoon/getGames` - Get Imoon games
- `GET /elbet/GetElbetGames` - Get Elbet games
- `GET /turbo/getGames` - Get Turbo games
- `GET /bgaming/getBGames` - Get BGaming games
- `GET /kagaming/getGames` - Get KA Gaming games
- `POST /session/createGameSession` - Create Spribe game session
- `POST /imoon/launchGame` - Launch Imoon game
- `POST /turbo/launch` - Launch Turbo game
- `POST /elbet/launch` - Launch Elbet game
- `POST /bgaming/launch` - Launch BGaming game
- `POST /kagaming/launch` - Launch KA Gaming game
- `GET /aviatrix/game/url` - Get Aviatrix URL

### Analytics
- `GET /analytics/getWagerLeaderboard` - Leaderboard
- `GET /analytics/getUserBetProfile` - User bet profile
- `GET /analytics/getTopGames` - Top games

---

## Key User States

### Authentication States
- **Guest**: Can browse games, view matches, but cannot play or bet
- **Authenticated**: Full access to games, betting, deposits, withdrawals

### Payment States
- **Pending**: Transaction being processed
- **Success**: Transaction completed successfully
- **Failed**: Transaction failed
- **Waiting Confirmation**: (Crypto) Transaction not found yet

### Game States
- **Loading**: Game session being created
- **Ready**: Game URL received, iframe loading
- **Error**: Failed to launch game

---

## Error Handling Flow

```mermaid
flowchart TD
    A[API Call] --> B{Response}
    B -->|Success| C[Process Data]
    B -->|Error| D{Error Type}
    D -->|Network Error| E[Show: Failed to fetch]
    D -->|401 Unauthorized| F[Clear localStorage]
    F --> G[Redirect to Login]
    D -->|400 Bad Request| H[Show API Error Message]
    D -->|500 Server Error| I[Show: Something went wrong]
    D -->|Other| J[Show Generic Error]
    H --> K[User Can Retry]
    I --> K
    J --> K
    E --> K
```

---

## Data Flow

### User Data Storage
- **localStorage**: Stores user object with token, userId, phone, etc.
- **React Query Cache**: Caches game lists, balance, transactions
- **Context**: Banner state, Game context (launch URLs)

### State Management
- **React Query**: Server state (games, balance, transactions)
- **React Context**: UI state (banners, game sessions)
- **Local State**: Form inputs, UI toggles, modals

---

## Security Considerations

1. **Token Storage**: JWT tokens stored in localStorage (consider httpOnly cookies for production)
2. **Token Validation**: BaseClass checks token expiration
3. **Route Protection**: Components check `base.isAuthenticated()` before sensitive actions
4. **Input Validation**: Form validation with react-hook-form
5. **Phone Normalization**: Kenyan phone numbers normalized before API calls

---

## Performance Optimizations

1. **Lazy Loading**: Routes loaded on demand
2. **Code Splitting**: Vendor chunks separated (react-vendor, query-vendor, ui-vendor, antd)
3. **React Query Caching**: Aggressive caching for game lists (10min stale, 1hr cache)
4. **Image Optimization**: WebP format for banners
5. **Console Removal**: Production build removes console.log statements

---

## Mobile vs Desktop Differences

| Feature | Mobile | Desktop |
|---------|--------|---------|
| Sidebar | Drawer (hidden) | Always visible |
| Bet Slip | Not shown | Right sidebar |
| Bottom Nav | Fixed bottom | Hidden |
| Game Grid | 3 columns | 6 columns |
| Category Carousel | 1 slide | 3 slides |
| Download Banner | Sticky top | Hidden |

---

## Future Enhancements

1. **Football API Integration**: Replace mock matches with real API
2. **Bet Slip Functionality**: Add/remove selections, calculate odds
3. **Live Betting**: Real-time odds updates
4. **Push Notifications**: Bet results, deposit confirmations
5. **Offline Support**: Service worker for offline game access

---

*Last Updated: February 11, 2026*
