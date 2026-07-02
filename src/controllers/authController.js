const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// @ts-ignore
const generateToken = (id) => {
    // @ts-ignore
    return jwt.sign({id}, process.env.JWT_SECRET, {expiresIn: '30d'});
}

// @ts-ignore
const registerUser = async (req, res) => {
    try {
        const { name, email, phone, password } = req.body;
        // check if null
        if(!name || !email || !phone ||!password) {
            return res.status(400).json({message: "Please fill all fields"});
        }
        
        // check if user already exists
        let userExists = await User.findOne({$or: [{email}, {phone}]});
        if(userExists) {
            return res.status(400).json({message: "User already exists"});
        }
        // hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const sanitizedName = email.toLowerCase();
        const upiId = `${sanitizedName.split('@')[0]}@phonepe`;

        // create new user
        const user = await User.create({
            name,
            email,
            phone,
            password: hashedPassword,
            upiId
        });

        if(user) {
            res.status(201).json({
                _id: user._id, 
                name: user.name,
                email: user.email,
                phone: user.phone,
                upiId: user.upiId,
                balance: user.balance,
                hasMPinSet: false,
                token: generateToken(user._id)
            })
        }
        else {
            res.status(400).json({message: "Invalid user data"});
        }
    }
    catch (error) {
        console.log(error)
    }
}
module.exports = {registerUser};