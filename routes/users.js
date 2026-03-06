// routes/users.js
const express = require('express');
const router = express.Router();
const { users } = require('../utils/data');
const { generateId } = require('../utils/IncrementalIdHandler'); // Giả sử bạn có hàm tạo ID tự tăng

// 1. Lấy toàn bộ User (C)
router.get('/', (req, res) => {
    const activeUsers = users.filter(u => !u.isDeleted);
    res.json(activeUsers);
});

// 2. Lấy User theo ID (R)
router.get('/:id', (req, res) => {
    const user = users.find(u => u.id === req.params.id && !u.isDeleted);
    user ? res.json(user) : res.status(404).json({ message: "Không tìm thấy user" });
});

// 3. Xoá mềm (D - Soft Delete)
router.delete('/:id', (req, res) => {
    const index = users.findIndex(u => u.id === req.params.id);
    if (index !== -1) {
        users[index].isDeleted = true;
        return res.json({ message: "Xoá mềm thành công", user: users[index] });
    }
    res.status(404).json({ message: "Không tìm thấy user" });
});

// 4. POST /enable - Chuyển status về true
router.post('/enable', (req, res) => {
    const { email, username } = req.body;
    const user = users.find(u => u.email === email && u.username === username && !u.isDeleted);
    
    if (user) {
        user.status = true;
        return res.json({ message: "Tài khoản đã được kích hoạt (Enable)", user });
    }
    res.status(400).json({ message: "Thông tin không chính xác hoặc user đã bị xoá" });
});

// 5. POST /disable - Chuyển status về false
router.post('/disable', (req, res) => {
    const { email, username } = req.body;
    const user = users.find(u => u.email === email && u.username === username && !u.isDeleted);
    
    if (user) {
        user.status = false;
        return res.json({ message: "Tài khoản đã bị vô hiệu hoá (Disable)", user });
    }
    res.status(400).json({ message: "Thông tin không chính xác hoặc user đã bị xoá" });
});

module.exports = router;