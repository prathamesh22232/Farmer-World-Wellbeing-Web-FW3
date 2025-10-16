// config/nodemailer.js (FINAL CORRECTED VERSION - ES Module)

// 1. Change 'require' to 'import'
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { 
        user: process.env.EMAIL_USER, 
        pass: process.env.EMAIL_PASS 
    },
});

// 2. Change 'module.exports = ...' to 'export default ...'
export default transporter;