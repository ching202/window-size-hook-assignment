# Packaging Reusable Logic into a Custom Hook

## Overview

This project demonstrates how to create and use a custom React Hook called `useWindowSize`. The hook tracks the browser window's width and height and provides that information to any component that imports it.

The application simulates a simple streaming website that automatically switches between a mobile layout and a desktop layout based on the current window width.

## Features

* Custom React Hook (`useWindowSize`)
* Tracks browser window width and height
* Updates automatically when the browser is resized
* Uses `useEffect` to manage event listeners
* Cleans up event listeners when the component unmounts
* Responsive mobile and desktop layouts

## Technologies Used

* React
* Vite
* JavaScript
* CSS

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
```

2. Navigate to the project directory:

```bash
cd window-size-hook-app
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

## How It Works

The `useWindowSize` custom hook stores the browser window dimensions in React state. It listens for the browser's `resize` event and updates the state whenever the window size changes.

Components can import the hook and access the current width and height without duplicating logic.

## Test Cases

### Normal Test Cases

1. Open the application on a desktop-sized browser window.

   * Expected Result: Desktop layout is displayed.

2. Resize the browser below 768 pixels wide.

   * Expected Result: Mobile layout is displayed.

3. Resize the browser back above 768 pixels wide.

   * Expected Result: Desktop layout returns.

### Edge Test Cases

1. Resize the browser to an extremely narrow width.

   * Expected Result: Application remains functional and displays mobile layout.

2. Rapidly resize the browser multiple times.

   * Expected Result: Width and height values update correctly without errors.

3. Refresh the page at a mobile-sized width.

   * Expected Result: Mobile layout loads immediately with correct dimensions.

## Learning Outcomes

This project demonstrates:

* Creating custom React hooks
* Using `useState` and `useEffect`
* Managing browser events
* Cleaning up event listeners
* Building reusable React logic
* Creating responsive user interfaces

## Author

Kyle Kitching
