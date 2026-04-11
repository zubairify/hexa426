
const users = [
    { id: 1, username: 'admin', password: 'password', role: 'admin' },
    { id: 2, username: 'user', password: 'password', role: 'user' },
    { id: 3, username: 'guest', password: 'password', role: 'guest' }
];

const authUser =     
    function(username, password, done) {
        const user = users.find(u => u.username === username);
        if (!user) {
            return done(null, false, { message: 'Incorrect username.' });
        }
        if (user.password !== password) {
            return done(null, false, { message: 'Incorrect password.' });
        }
        return done(null, user);
    };

module.exports = { authUser };
