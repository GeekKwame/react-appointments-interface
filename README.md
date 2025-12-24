# React Appointments Interface

A modern React application for managing pet appointments with search, sort, and add functionality.

## Features

- 📅 **View Appointments**: Display all appointments in a clean, organized list
- 🔍 **Search**: Search appointments by pet name, owner name, or notes
- 📊 **Sort**: Sort appointments by pet name, owner name, or date (ascending/descending)
- ➕ **Add Appointments**: Add new appointments with pet name, owner name, date, time, and notes
- 🗑️ **Delete Appointments**: Remove appointments from the list
- 🎨 **Modern UI**: Built with Tailwind CSS for a beautiful, responsive design

## Technologies Used

- **React** - UI library
- **Create React App** - Build tooling with CRACO
- **Tailwind CSS** - Styling
- **React Icons** - Icon library

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd react-interface
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
src/
  ├── components/
  │   ├── AddAppointments.jsx    # Form to add new appointments
  │   ├── AppointmentsList.jsx  # Component to display appointments
  │   └── Search.jsx            # Search and sort functionality
  ├── App.jsx                   # Main app component
  ├── Data.json                 # Initial appointments data
  └── index.jsx                 # App entry point
```

## Features in Detail

### Search
- Real-time search filtering
- Searches across pet name, owner name, and appointment notes
- Case-insensitive matching

### Sort
- Sort by Pet Name, Owner Name, or Date
- Ascending or Descending order
- Visual indicators for current sort selection

### Add Appointment
- Form validation for required fields
- Date and time pickers
- Notes field for additional information
- Automatically adds to the appointments list

## License

This project is open source and available under the MIT License.
