# Color Hunt Server

A Node.js Express server for the Color Hunt project that manages color palette data and responds to HTTP requests from clients.

## Features

- Color palette management
- Color validation (HEX and RGB)
- Database operations (read/write)
- Logging system
- RESTful API endpoints

## Technologies Used

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Jest** - Testing framework
- **dotenv** - Environment variable management

## Project Structure

```
├── server.js          # Main server file
├── app.js             # Express app configuration
├── modules/           # Core modules
│   └── palette.js     # Palette data module
├── routers/           # API route handlers
│   └── palette.js     # Palette routes
├── services/          # Business logic services
│   ├── convert.js     # Color conversion utilities
│   ├── logger.js      # Logging service
│   ├── db/            # Database services
│   │   ├── read.js    # Database read operations
│   │   └── write.js   # Database write operations
│   └── validation/    # Input validation
│       ├── color.js   # Color validation
│       ├── db.js      # Database validation
│       └── object.js  # Object validation
├── utils/             # Utility functions
│   └── middlewares/   # Express middlewares
│       └── logger.js  # Logger middleware
└── test/              # Test files
    └── services/      # Service tests
```

## Installation

1. Clone the repository:
```bash
git clone https://github.com/safranowith/color-hunt-server.git
cd color-hunt-server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory with your environment variables:
```env
LOGGER_PATH=C:/temp-db
LOGGER_FILE=logger.log
```

## Usage

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

### Running Tests
```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage
```

## API Endpoints

- `/api/palette` - Palette management endpoints

## Environment Variables

- `LOGGER_PATH` - Path for log files (default: C:/temp-db)
- `LOGGER_FILE` - Log file name (default: logger.log)

## License

MIT
