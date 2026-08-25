# Password Generator

A lightweight React + Vite app for generating secure random passwords with customizable options.

## Features

- Adjustable password length from 4 to 32 characters
- Option to include numbers
- Option to include symbols
- Instant password generation
- Copy-to-clipboard support
- Clean, responsive UI built with React and Tailwind CSS

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install dependencies

```bash
npm install
```

### Run the app locally

```bash
npm run dev
```

The application will start in development mode and be available in your browser.

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Project Scripts

```bash
npm run dev      # start the Vite development server
npm run build    # type-check and create a production build
npm run preview  # preview the production build locally
npm run lint     # run ESLint checks
```

## How it works

The app generates a password using a base character set of uppercase and lowercase letters. If the user enables numbers and/or symbols, those characters are added to the available pool before generating a random password of the selected length.

A copy button lets the user quickly copy the generated password to the clipboard for immediate use.

## Project Structure

```text
passwordGenerator/
├── src/
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── eslint.config.js
└── README.md
```

## Notes

This project is a simple password generator app for quick use cases such as account creation, testing credentials, or generating temporary secure strings.
