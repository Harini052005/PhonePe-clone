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
        if(!name || !email || !phone || !password) {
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


const loginUser = async (req, res) => {

    const { email, password } = req.body;
    if(!email || !password) {
        return res.status(400).json({message: "All fields are required. Please provide email and password"});
    }

    try {
        const user = await User.findOne({ email });

        if(!user) {
            return res.status(400).json({message: "Invalid credentials"});
        }
        
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            upiId: user.upiId,
            balance: user.balance,
            hasMPinSet: !!user.mpin,
            token: generateToken(user._id)
        })
    }
    catch (error) {
        console.log(error);
        res.status(500).json({message: "Server error"});
    }
}

const setMpin = async (req, res) => {
    const { mpin } = req.body;
    if(!mpin || mpin.length != 4) {
        return res.status(400).json({message: "MPin must be a 4-digit number"});
    }

    const salt = await bcrypt.genSalt(10);
    const hashedMpin = await bcrypt.hash(mpin, salt);
    
    const user = await User.findByIdAndUpdate(req.user._id, { mpin: hashedMpin }, { new: true });
    if(user) {
        res.json({message: "MPin set successfully"});
    }
    else {
        res.status(404).json({message: "User not found"});
    }
}

const getUserProfile = async (req, res) => {
    const user = await User.findById(req.user._id);
    if(user) {
        res.json(user);
    }
    else {
        res.status(404).json({message: "User not found"});
    }
}

module.exports = { registerUser, loginUser, setMpin, getUserProfile };