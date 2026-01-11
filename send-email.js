const nodemailer = require('nodemailer');

// Configuration provided by user, with added headers section
const emailConfig = {
    host: "smtp.unosend.co",
    port: 587,
    auth: {
        user: "unosend",
        pass: "un_kDWiRxBeZJCgVxsqI2llJaLh-AKVJAQj"
    },
    secure: false,
    ignoreTLS: true,
    pool: true,
    // New optional headers section
    headers: {
        'X-Entity-Ref-ID': '123456',
        'X-Campaign-Code': 'SUMMER2026',
        'X-Custom-Priority': 'High',
        // Official Unosend Tracking Headers
        'X-Unosend-Track-Opens': 'true',
        'X-Unosend-Track-Clicks': 'true',
        'X-Unosend-Tags': 'test,campaign'
    }
};

async function sendEmail() {
    try {
        console.log('Configuring transporter...');

        // Extract headers to be used in the message options
        const customHeaders = emailConfig.headers || {};

        // Create transporter
        // Note: Headers in the transport configuration (defaults) vs message configuration
        // The user asked "When present, these headers should be forwarded to the SMTP configuration"
        // Usually headers are part of the *message* object in Nodemailer, not the transporter config itself,
        // UNLESS they mean "defaults". 
        // passing them as 'headers' in the defaults argument of createTransport allows them to be applied to every email.

        const transporter = nodemailer.createTransport({
            host: emailConfig.host,
            port: emailConfig.port,
            secure: emailConfig.secure,
            ignoreTLS: emailConfig.ignoreTLS,
            pool: emailConfig.pool,
            auth: emailConfig.auth,
            // If we want these headers to be applied to all emails sent with this transporter:
            headers: customHeaders
        });

        console.log('Sending email...');

        const info = await transporter.sendMail({
            from: '"Mooovato Test" <no-reply@mooovato.com>',
            to: 'ani.isahakyan@movato.com',
            // Wait, for unosend usually you need a valid sender or it might get rejected? 
            // I'll try a generic one. 
            // Actually, I'll send it to a throwaway address or just leave it generic to see if the connection works.
            // Let's use 'test@example.com' as a safe default.
            subject: 'Test Email with Custom Headers',
            text: 'This is a test email to verify custom headers configuration. Visit https://movato.com',
            html: '<b>This is a test email to verify custom headers configuration.</b><br><br><a href="https://movato.com">Visit Movato.com</a>',
            // We can also override/add headers here if needed, but the requirement was valid for the config
        });

        console.log('Message sent: %s', info.messageId);
        console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
        console.log('Accepted:', info.accepted);
        console.log('Response:', info.response);

    } catch (error) {
        console.error('Error sending email:', error);
    }
}

sendEmail();
