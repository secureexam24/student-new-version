# Student Exam Module with Advanced Security

A comprehensive online examination system with robust anti-cheating measures and proctoring capabilities.

## Project info

**URL**: https://lovable.dev/projects/bf0935ca-18f8-48c5-86a2-b1ebd24063cf

## Features

### 🔒 Advanced Security Measures
- **Keyboard Restrictions**: All keyboard shortcuts (Ctrl+C, Ctrl+V, F12, etc.) are disabled
- **Mouse Controls**: Right-click context menu and text selection are blocked
- **Tab Monitoring**: Continuous monitoring of tab switching and window focus
- **Developer Tools Detection**: Automatic detection and prevention of developer tools
- **Copy/Paste Prevention**: Complete blocking of copy, paste, and cut operations
- **Progressive Warnings**: Three-strike system with escalating warnings before auto-submission

### 📝 Exam Features
- **Student Registration**: Secure student enrollment with validation
- **Access Code System**: Protected exam access with unique codes
- **Real-time Timer**: Countdown timer with auto-submission on expiry
- **Question Navigation**: Easy navigation between questions with progress tracking
- **Answer Tracking**: Comprehensive answer tracking with time spent per question
- **Review System**: Mark questions for review functionality
- **Auto-Save**: Automatic saving of answers to prevent data loss

### 🛡️ Proctoring Capabilities
- **Fullscreen Enforcement**: Mandatory fullscreen mode during exams
- **Violation Detection**: Real-time detection of security violations
- **Auto-Submission**: Automatic exam submission on policy violations
- **Security Warnings**: Clear communication of security measures to students
- **Audit Trail**: Complete logging of all exam activities and violations

## Security Implementation

### Key Security Components

1. **`useExamSecurity` Hook** (`src/hooks/use-exam-security.ts`)
   - Centralized security management
   - Event listener management for all security measures
   - Progressive warning system
   - Violation counting and auto-submission logic

2. **Security Features**
   - **Keyboard Security**: Blocks all dangerous key combinations and function keys
   - **Mouse Security**: Prevents right-click, text selection, and drag operations
   - **Clipboard Security**: Blocks copy, paste, and cut operations
   - **Focus Security**: Monitors window focus and tab visibility
   - **Developer Tools Detection**: Detects and prevents DevTools opening

3. **Exam Flow with Security**
   - Access Code Entry → Student Registration → Security Warning → Proctored Exam
   - Security measures activate only during the exam phase
   - Clear warnings and consent before exam begins

### Security Violation Handling

The system implements a three-strike policy:
1. **First Violation**: Warning notification
2. **Second Violation**: Final warning
3. **Third Violation**: Immediate auto-submission

All violations are logged and tracked for audit purposes.

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/bf0935ca-18f8-48c5-86a2-b1ebd24063cf) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/bf0935ca-18f8-48c5-86a2-b1ebd24063cf) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/tips-tricks/custom-domain#step-by-step-guide)
