# Testmail.app Viewer

A responsive web application built with Vite.js and React for viewing and managing emails from Testmail.app. This app provides a clean, mobile-friendly interface to read emails instead of working with raw JSON data.

## Features

### 🔧 Settings Management

- **API Configuration**: Set your Testmail.app API key and namespace through the browser UI
- **Local Storage**: Settings are automatically saved in localStorage for persistence across sessions
- **Mobile-Friendly**: Works seamlessly on desktop and mobile browsers (iOS/Android)

### 📧 Email Management

- **Email List View**: Browse emails in an organized card layout
- **Full Email View**: Read complete email content with proper HTML rendering
- **Smart Filters**: Filter by tags and search by subject/sender
- **Pagination**: Load More button to handle large inboxes efficiently (12 emails per page)

### 🎨 User Experience

- **Light/Dark Theme**: Toggle between themes with localStorage persistence
- **Responsive Design**: Optimized for all screen sizes
- **Safe HTML Rendering**: Sanitized HTML content to prevent XSS attacks
- **Loading States**: Clear feedback during API calls

## Quick Start

### 1. Installation

```bash
# Clone or download the project
cd testmail-app-viewer

# Install dependencies
npm install

# Start development server
npm run dev
```

### 2. Configuration

1. Open the app in your browser (typically `http://localhost:5173`)
2. Click **Settings** in the navigation
3. Enter your **API Key** and **Namespace** from Testmail.app
4. Click **Save Settings**

### 3. View Emails

1. Navigate to the **Emails** tab
2. Your emails will load automatically (12 emails per page)
3. Use search to find specific emails by subject, sender, or recipient
4. Use tag filter dropdown if your emails have tags
5. Click **Load More** button to load additional emails
6. Click any email card to view full content

## API Configuration

### Getting Your Credentials

1. Visit [Testmail.app](https://testmail.app/)
2. Sign up or log in to get your API key
3. Create a namespace for organizing your emails
4. Enter these credentials in the app's Settings page

### Example API Response

The app consumes JSON from the Testmail.app API:

```
https://api.testmail.app/api/json?apikey=YOUR_KEY&namespace=YOUR_NAMESPACE&pretty=true
```

## Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Type checking
npm run type-check

# Linting
npm run lint
```

## Project Structure

```
src/
├── components/          # React components
│   ├── EmailCard.tsx   # Individual email preview
│   ├── EmailList.tsx   # Email list container with pagination
│   ├── EmailViewer.tsx # Full email view
│   ├── Filters.tsx     # Search and tag filter controls
│   ├── SettingsForm.tsx # API configuration form
│   └── ThemeToggle.tsx # Light/dark mode toggle
├── pages/              # Page components
│   ├── EmailsPage.tsx  # Main email page
│   └── SettingsPage.tsx # Settings page
├── hooks/              # Custom React hooks
│   └── useTheme.ts     # Theme management
├── utils/              # Utility functions
│   ├── api.ts          # API calls to Testmail.app with pagination
│   ├── sanitize.ts     # HTML sanitization
│   └── storage.ts      # localStorage helpers
├── types/              # TypeScript definitions
│   └── email.ts        # Email and app interfaces
└── App.tsx             # Main application component
```

## Security Features

### HTML Sanitization

Email HTML content is sanitized using DOMPurify to prevent XSS attacks while preserving safe formatting:

- **Allowed Elements**: `p`, `br`, `strong`, `em`, `div`, `h1-h6`, `ul`, `ol`, `li`, `a`, `img`, `table`, etc.
- **Allowed Attributes**: `href`, `title`, `alt`, `src`, `style`, `class` (filtered)
- **Blocked Content**: `<script>`, `<iframe>`, `<object>`, event handlers

### Data Privacy

- **Local Storage Only**: API credentials are stored in browser localStorage
- **No Server Required**: Purely client-side application
- **Direct API Calls**: Communicates only with Testmail.app API

## Browser Support

- **Modern Browsers**: Chrome, Firefox, Safari, Edge (latest versions)
- **Mobile Browsers**: iOS Safari, Android Chrome
- **Progressive Enhancement**: Graceful degradation for older browsers

## Troubleshooting

### Common Issues

**"Settings Required" Message**

- Ensure you've entered both API key and namespace in Settings
- Verify credentials are correct by checking Testmail.app dashboard

**"Failed to load emails" Error**

- Check API credentials are valid
- Verify namespace exists and has permissions
- Check browser network tab for specific error details

**Pagination Issues**

- If "Load More" button doesn't appear, check if all emails are already loaded
- Each page loads 12 emails by default
- Button shows remaining email count

**Filter Not Working**

- Tag filter only appears when emails have tags
- Search works across subject, sender, and recipient fields
- Clear filters to reset search and tag selection

**Theme Not Persisting**

- Ensure localStorage is enabled in your browser
- Check if browser is in private/incognito mode

**Mobile Display Issues**

- Clear browser cache and reload
- Ensure viewport meta tag is present (included in index.html)

### Browser Developer Tools

Enable browser developer tools to:

- Check API response details in Network tab
- View localStorage values in Application tab
- Monitor console for error messages

## Contributing

### Development Setup

1. Fork the repository
2. Install dependencies: `npm install`
3. Start development: `npm run dev`
4. Make changes and test thoroughly
5. Build for production: `npm run build`

### Code Style

- Use TypeScript for all new code
- Follow existing component patterns
- Add proper error handling
- Include responsive design considerations
- Test on both desktop and mobile

## License

Licensed under the MIT License

---

**Note**: This application is not officially affiliated with Testmail.app. It's a community-built tool for viewing Testmail.app emails in a user-friendly interface. Please ensure you comply with Testmail.app's API terms of service when using this application.
