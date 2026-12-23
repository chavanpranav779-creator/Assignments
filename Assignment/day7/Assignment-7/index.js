
const users = require('./users/user');

// 1. Get all users
users.getAllUsers((err, result) => {
    if (err) return console.log(err);
    console.log("All Users:", result);
});

// 2. Get user by ID
users.getUserById(1, (err, result) => {
    if (err) return console.log(err);
    console.log("User By ID:", result);
});

// 3. Get user by Email
users.getUserByEmail('pranav@gmail.com', (err, result) => {
    if (err) return console.log(err);
    console.log("User By Email:", result);
});

// 4. Create user
users.createUser(
    'Amit',
    'amit@gmail.com',
    '12345',
    '9876543212',
    'Student',
    'user',
    (err, result) => {
        if (err) return console.log(err);
        console.log("New User ID:", result);
    }
);
