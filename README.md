# Book Manager App with i18n Support

This React application demonstrates a book management system with internationalization (i18n) support. It allows users to manage books while providing a multilingual interface.

## Features

- 🌐 Multi-language support (English, French, Hindi)
- 📚 Book management interface with title and author fields
- 🎨 Responsive dark theme UI
- 📅 Localized date and number formatting
- 🔄 Language persistence
- ⚡ Dynamic language switching via dropdown

## Screenshots

The application supports multiple languages with localized:
- UI elements
- Form validations
- Date formats
- Number/currency formats
- Right-to-left (RTL) support for applicable languages

## Tech Stack

- React 18
- react-i18next
- i18next-http-backend
- i18next-browser-languagedetector

## Translations Available

- 🇬🇧 English
- 🇫🇷 French (Français)
- 🇮🇳 Hindi (हिंदी)

## Key Features Demonstrated

- Language switcher in navbar
- Localized form validation messages
- Formatted dates according to locale
- Formatted numbers/currency according to locale
- RTL layout support
- Persistent language selection

## Getting Started

1. **Install Dependencies**
```bash
npm install
```

2. **Start Development Server**
```bash
npm start
```

## Adding New Languages

1. Create translation file:
```json
{
  "welcome": "Welcome message",
  "buttons": {
    "login": "Login text",
    "logout": "Logout text",
    "add_book": "Add Book text",
    "cancel": "Cancel text"
  },
  "form": {
    "title": "Title label",
    "author": "Author label",
    "required": "Required field message"
  },
  "today_is": "Today is label",
  "price_example": "Price example label"
}
```

2. Add locale configuration in `i18n.js`

## License

This project is licensed under the MIT License.