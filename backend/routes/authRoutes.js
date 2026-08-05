const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();

// API ĐĂNG KÝ
router.post('/register', async (req, res) => {
  try {
    const { name, phone, password, address } = req.body;
    
    // Kiểm tra xem tên hoặc số điện thoại đã tồn tại chưa
    const existingUser = await User.findOne({ $or: [{ name }, { phone }] });
    if (existingUser) {
      return res.status(400).json({ message: 'Tên hoặc số điện thoại này đã được sử dụng!' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({ name, phone, password: hashedPassword, address });
    await newUser.save();
    res.status(201).json({ message: 'Đăng ký thành công!' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// API ĐĂNG NHẬP (Bằng Tên và Mật khẩu)
router.post('/login', async (req, res) => {
  try {
    const { name, password } = req.body;
    
    // Tìm người dùng theo Tên
    const user = await User.findOne({ name });
    if (!user) {
      return res.status(400).json({ message: 'Tên đăng nhập không tồn tại!' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Mật khẩu không chính xác!' });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role }, 
      process.env.JWT_SECRET, 
      { expiresIn: '1d' }
    );

    res.json({ 
      token, 
      user: { id: user._id, name: user.name, phone: user.phone, role: user.role } 
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;