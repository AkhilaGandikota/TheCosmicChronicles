require('dotenv').config();

module.exports = {
    // Database configuration
    database: {
        url: process.env.MONGODB_URI || 'mongodb://localhost:27017/cosmic_chronicles',
        options: {}
    },

    // Server configuration
    server: {
        port: process.env.PORT || 3000,
        env: process.env.NODE_ENV || 'development',
        baseUrl: process.env.BASE_URL || 'http://localhost:3000'
    },

    // JWT configuration
    jwt: {
        secret: process.env.JWT_SECRET || "v3ry$tr0ng$ecretK3y123456789!",
        expiresIn: '7d'
    },

    // OAuth configuration
    oauth: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            callbackURL: process.env.GOOGLE_CALLBACK_URL || 'http://localhost:3000/auth/google/callback'
        },
        github: {
            clientId: process.env.GITHUB_CLIENT_ID,
            clientSecret: process.env.GITHUB_CLIENT_SECRET,
            callbackURL: process.env.GITHUB_CALLBACK_URL || 'http://localhost:3000/auth/github/callback'
        }
    },

    // Email configuration (for verification and password reset)
    email: {
        service: 'gmail',
        host: 'smtp.gmail.com',
        port: 587,
        secure: false,
        auth: {
            user: process.env.EMAIL_USER || 'your-email@gmail.com',
            pass: process.env.EMAIL_PASS || 'your-app-specific-password'
        },
        tls: {
            rejectUnauthorized: false
        }
    },

    // Security configuration
    security: {
        bcryptSaltRounds: 10,
        passwordResetTokenExpiry: 3600000 // 1 hour in milliseconds
    }
}; 