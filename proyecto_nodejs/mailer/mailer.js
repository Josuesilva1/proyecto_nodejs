const nodemailer = require('nodemailer');

const mailConfig = {
    host: 'smtp.ethereal.email',
    port: 587,
    auth: {
        user: 'bulah.rohan@ethereal.email',
        pass: 'Ns56fe3CXQZk4rjd86'
    }
};

module.exports = nodemailer.createTransport(mailConfig);