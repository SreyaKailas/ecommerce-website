const mysql = require('mysql');

const connection = mysql.createConnection({
    host: 'localhost',      // Change this if your MySQL server is hosted elsewhere
    user: '#',         // Your MySQL username
    password: '#', // Your MySQL password
    database: 'ecommerce' ,  // Your actual database name
    multipleStatements: true
});

connection.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
        return;
    }
    console.log('Connected to MySQL successfully!');

    connection.query("SHOW TABLES;", (err, results) => {
        if (err) {
          console.error("Error fetching tables:", err);
        } else {
          console.log("Tables in database:", results);
        }

    // Close the connection only after a successful connection
    connection.end();
    });
});
