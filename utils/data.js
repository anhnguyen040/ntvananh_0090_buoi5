// utils/data.js
let roles = [
    { id: "r1", name: "Admin", description: "Quản trị hệ thống", createdAt: new Date() },
    { id: "r2", name: "User", description: "Người dùng cơ bản", createdAt: new Date() }
];

let users = [
    { 
        id: "1", 
        username: "admin", 
        password: "123", 
        email: "admin@gmail.com", 
        fullName: "Administrator", 
        avatarUrl: "https://i.sstatic.net/l60Hf.png",
        status: true,
        role: "r1",
        loginCount: 0,
        isDeleted: false,
        createdAt: new Date()
    }
];

module.exports = { users, roles };