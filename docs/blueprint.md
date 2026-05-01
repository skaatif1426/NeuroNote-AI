# **App Name**: NeuroNote AI

## Core Features:

- Notes List Management: Displays all notes in newest-first order on the home screen. Each note card shows the first line, a short content preview, and an updated timestamp. An empty state message 'Start capturing your thoughts. Tap + to create your first note.' is shown when no notes exist. Users can delete notes permanently via long press or swipe actions.
- Instant Note Creation: A floating '+' button allows for instant creation of a new note. The editor auto-focuses the cursor immediately upon creation. Empty notes are not saved as blank cards unless content has been typed.
- Full-Screen Note Editor: A dedicated, full-screen text editor for writing and editing note content. The cursor auto-focuses when a note is opened or newly created. The back button automatically saves the latest content and returns to the Notes List.
- Debounced Auto-Saving: Notes are automatically saved without a manual save button. Saving occurs after 500-800ms of typing inactivity (debounced), not on every keystroke. A small, non-intrusive 'Saved' indicator confirms successful saving.
- Local Persistent Storage: Securely stores note data (id, content, createdAt, updatedAt) locally on the device/browser. Data persists across app sessions. No cloud sync, authentication, or backend is involved.

## Style Guidelines:

- Primary color: 'Intuition Indigo' (#696BDB), a thoughtful blue-purple symbolizing clarity and insight, contributing to a premium and calm feel.
- Background color: 'Mind Canvas' (#EFF0F6), a very light shade providing a clean, expansive surface, enhancing the minimal and modern aesthetic.
- Accent color: 'Clarity Blue' (#107DCC), a bold yet elegant darker blue used for interactive elements and guiding user focus with crisp contrast, reflecting a clean style.
- Font: 'Inter' (sans-serif), chosen for its modern, clean lines, excellent readability across various text lengths, and contribution to a minimal, premium, and calm user experience.
- Employ a minimalist, consistent set of simple line icons only to maintain a clean UI and ensure fast loading times, aligning with the app's 'less is more' philosophy.
- Prioritize a mobile-first, single-column layout with generous spacing and rounded cards to ensure a clean, uncluttered interface and easy navigation, suitable for on-the-go usage and a premium feel.
- Implement subtle, fast transitions for navigation between screens to maintain a responsive feel, avoiding flashy animations and complex movements for a calm and efficient user experience.