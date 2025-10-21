# Subscriber Admin Portal

This project is a simple web portal for managing subscribers in a SQL database. It allows an admin to add, modify, and remove entries in the subscriber table, which includes the fields: username, domain, and password.

## Project Structure

```
subscriber-admin-portal
├── src
│   ├── app.js                # Entry point of the application
│   ├── routes
│   │   └── subscribers.js     # Routes for managing subscribers
│   ├── controllers
│   │   └── subscribersController.js # Logic for handling subscriber operations
│   ├── views
│   │   ├── layout.ejs        # Main layout for the application
│   │   ├── index.ejs         # Displays list of subscribers
│   │   ├── add.ejs           # Form for adding a new subscriber
│   │   └── edit.ejs          # Form for editing an existing subscriber
│   ├── public
│   │   ├── css
│   │   │   └── style.css      # CSS styles for the application
│   │   └── js
│   │       └── main.js        # Client-side JavaScript
│   └── db
│       ├── index.js           # Database connection and queries
│       └── schema.sql         # SQL schema for the subscriber table
├── package.json               # npm configuration file
├── .env.example               # Example environment variables
└── README.md                  # Project documentation
```

## Setup Instructions

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd subscriber-admin-portal
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Set up the database:**
   - Create a database in your SQL server.
   - Run the SQL commands in `src/db/schema.sql` to create the necessary table.

4. **Configure environment variables:**
   - Copy `.env.example` to `.env` and fill in the required database connection details.

5. **Run the application:**
   ```
   npm start
   ```

6. **Access the portal:**
   - Open your web browser and go to `http://localhost:3000`.

## Usage

- **View Subscribers:** The main page displays a list of all subscribers.
- **Add Subscriber:** Click on the "Add Subscriber" link to open a form for adding a new subscriber.
- **Edit Subscriber:** Click on the "Edit" link next to a subscriber to modify their details.
- **Delete Subscriber:** Click on the "Delete" link next to a subscriber to remove them from the database.

## Contributing

Feel free to submit issues or pull requests for improvements or bug fixes.