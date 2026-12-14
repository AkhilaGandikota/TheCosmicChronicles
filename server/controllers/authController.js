const User = require('../models/User');
const jwt = require('jsonwebtoken');
const config = require('../config');
const nodemailer = require('nodemailer');
const { OAuth2Client } = require('google-auth-library');
const axios = require('axios');

// Create email transporter
const transporter = nodemailer.createTransport(config.email);

// Google OAuth client
const googleClient = new OAuth2Client(config.oauth.google.clientId);

const authController = {
    // Register new user
    async register(req, res) {
        try {
            const { name, email, password } = req.body;
            console.log('Registration attempt:', { name, email });

            // Check if user already exists
            let user = await User.findOne({ email });
            if (user) {
                console.log('User already exists:', email);
                return res.status(400).json({ 
                    success: false, 
                    message: 'Email already registered' 
                });
            }

            // Create new user
            user = new User({ 
                name, 
                email, 
                password,
                verified: true  // Temporarily set verified to true
            });
            
            try {
                await user.save();
                console.log('User created successfully:', email);
            } catch (saveError) {
                console.error('Error saving user:', saveError);
                return res.status(500).json({
                    success: false,
                    message: 'Error creating user: ' + saveError.message
                });
            }

            // Generate JWT
            const token = jwt.sign(
                { userId: user._id },
                config.jwt.secret,
                { expiresIn: config.jwt.expiresIn }
            );

            res.status(201).json({
                success: true,
                token,
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    verified: user.verified
                }
            });
        } catch (error) {
            console.error('Registration error:', error);
            res.status(500).json({ 
                success: false, 
                message: 'Error creating user: ' + error.message
            });
        }
    },

    // Login user
    async login(req, res) {
        try {
            const { email, password } = req.body;

            // Find user and check password
            const user = await User.findByCredentials(email, password);
            
            // Update last login
            await user.updateLastLogin();

            // Generate JWT
            const token = jwt.sign(
                { userId: user._id },
                config.jwt.secret,
                { expiresIn: config.jwt.expiresIn }
            );

            res.json({
                success: true,
                token,
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    verified: user.verified
                }
            });
        } catch (error) {
            res.status(401).json({ 
                success: false, 
                message: 'Invalid login credentials' 
            });
        }
    },

    // Google OAuth login
    async googleLogin(req, res) {
        try {
            const { token } = req.body;
            const ticket = await googleClient.verifyIdToken({
                idToken: token,
                audience: config.oauth.google.clientId
            });

            const { name, email, picture } = ticket.getPayload();

            // Find or create user
            let user = await User.findOne({ email });
            if (!user) {
                user = new User({
                    name,
                    email,
                    googleId: ticket.getUserId(),
                    avatar: picture,
                    verified: true
                });
                await user.save();
            }

            // Generate JWT
            const jwtToken = jwt.sign(
                { userId: user._id },
                config.jwt.secret,
                { expiresIn: config.jwt.expiresIn }
            );

            res.json({
                success: true,
                token: jwtToken,
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    verified: user.verified
                }
            });
        } catch (error) {
            res.status(401).json({ 
                success: false, 
                message: 'Google authentication failed',
                error: error.message 
            });
        }
    },

    // GitHub OAuth login
    async githubLogin(req, res) {
        try {
            const { code } = req.body;

            // Exchange code for access token
            const tokenResponse = await axios.post(
                'https://github.com/login/oauth/access_token',
                {
                    client_id: config.oauth.github.clientId,
                    client_secret: config.oauth.github.clientSecret,
                    code
                },
                {
                    headers: { Accept: 'application/json' }
                }
            );

            const accessToken = tokenResponse.data.access_token;

            // Get user data from GitHub
            const userResponse = await axios.get('https://api.github.com/user', {
                headers: { Authorization: `token ${accessToken}` }
            });

            const { login, name, email, avatar_url } = userResponse.data;

            // Find or create user
            let user = await User.findOne({ githubId: login });
            if (!user) {
                user = new User({
                    name: name || login,
                    email: email || `${login}@github.com`,
                    githubId: login,
                    avatar: avatar_url,
                    verified: true
                });
                await user.save();
            }

            // Generate JWT
            const token = jwt.sign(
                { userId: user._id },
                config.jwt.secret,
                { expiresIn: config.jwt.expiresIn }
            );

            res.json({
                success: true,
                token,
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    verified: user.verified
                }
            });
        } catch (error) {
            res.status(401).json({ 
                success: false, 
                message: 'GitHub authentication failed',
                error: error.message 
            });
        }
    },

    // Request password reset
    async forgotPassword(req, res) {
        try {
            const { email } = req.body;
            const user = await User.findOne({ email });

            if (!user) {
                return res.status(404).json({ 
                    success: false, 
                    message: 'User not found' 
                });
            }

            // Generate reset token
            const resetToken = user.generatePasswordResetToken();
            await user.save();

            // Send reset email
            await transporter.sendMail({
                to: email,
                subject: 'Reset your Cosmic Chronicles password',
                html: `Please click <a href="${config.server.baseUrl}/reset-password/${resetToken}">here</a> to reset your password.`
            });

            res.json({
                success: true,
                message: 'Password reset email sent'
            });
        } catch (error) {
            res.status(500).json({ 
                success: false, 
                message: 'Error requesting password reset',
                error: error.message 
            });
        }
    },

    // Reset password
    async resetPassword(req, res) {
        try {
            const { token, password } = req.body;

            const user = await User.findOne({
                resetPasswordToken: token,
                resetPasswordExpires: { $gt: Date.now() }
            });

            if (!user) {
                return res.status(400).json({ 
                    success: false, 
                    message: 'Invalid or expired reset token' 
                });
            }

            // Update password and clear reset token
            user.password = password;
            user.resetPasswordToken = undefined;
            user.resetPasswordExpires = undefined;
            await user.save();

            res.json({
                success: true,
                message: 'Password successfully reset'
            });
        } catch (error) {
            res.status(500).json({ 
                success: false, 
                message: 'Error resetting password',
                error: error.message 
            });
        }
    },

    // Verify email
    async verifyEmail(req, res) {
        try {
            const { token } = req.params;

            const user = await User.findOne({ verificationToken: token });
            if (!user) {
                return res.status(400).json({ 
                    success: false, 
                    message: 'Invalid verification token' 
                });
            }

            user.verified = true;
            user.verificationToken = undefined;
            await user.save();

            res.json({
                success: true,
                message: 'Email successfully verified'
            });
        } catch (error) {
            res.status(500).json({ 
                success: false, 
                message: 'Error verifying email',
                error: error.message 
            });
        }
    }
};

module.exports = authController; 