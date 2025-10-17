const {
  register,
  update,
  verify,
  resendOtp,
  login,
  getAll,
  makeAdmin,
  googleAuthLogin,
} = require('../controllers/user')
const { authenticate, adminAuth } = require('../middleware/authentication')
const uploads = require('../middleware/multer')
const { registerValidator, verifyValidator, resendValidator } = require('../middleware/validator')
const { loginProfile, profile } = require('../middleware/passport')

const router = require('express').Router()

router.post('/register', uploads.single('profilePicture'), registerValidator, register)

router.post('/verify', verifyValidator, verify)

router.post('/resend-otp', resendValidator, resendOtp)

router.post('/login', login)

/**
 * @swagger
 * /api/v1/users:
 *   get:
 *     summary: Retrieve all users in the database
 *     description: All users will be displayed.
 *     responses:
 *       200:
 *         description: A list of users
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         description: The user's ID
 *                         example: 83e3a1fe8d9ab7ff15abac23
 *                       fullName:
 *                         type: string
 *                         description: The User's fullname
 *                         example: Mije Digban
 *                       email:
 *                         type: string
 *                         description: The User's Email
 *                         example: mdigban@gmail.com
 *                       phoneNumber:
 *                         type: string
 *                         description: The User's phone number
 *                         example: 09056345749
 *                       age:
 *                         type: Number
 *                         description: The User's age
 *                         example: 38
 *
 *
 */
router.get('/users', getAll)

router.patch('/users/:id', authenticate, adminAuth, makeAdmin)

router.get('/auth/google', profile)

router.get('/auth/google/callback', loginProfile, googleAuthLogin)

module.exports = router
