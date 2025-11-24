import { User } from "../models/user.model.js";

const registerUser = async (req, res) =>
{
    try {
        const {username, password, email} = req.body;
        

        if(!username || !password || !email)
        {
            return res.status(400).json({ message: "All fields are required" });
        }

        //check if user already exists
        const userExists = await User.findOne({email: email.toLowerCase()});
        if(userExists)
        {
            return res.status(400).json({ message: "User already exists" });
        }

        //create user
        const newUser = await User.create(
            {
                username,
                email: email.toLowerCase(),
                password
            });

            res.status(201).json(
                { 
                    message: "User register successfully",
                    user: {id: newUser._id, email: newUser.email, username: newUser.username}
                });


    } catch (error) {
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
}

//login user 
const loginUser = async (req, res) => 
{
    try {

        //check email and password from req body
        const {email, password} = req.body;

        const user = await User.findOne(
            {
                email: email.toLowerCase()
            });
        //check if user exists
        if(!user) 
        {
            return res.status(404).json({ message: "User not found!" });
        }

        //compare password
        const isMatch = await user.comparePassword(password);
        if(!isMatch)
        {
            return res.status(400).json({ message: "Invalid Credentials!" });
        }

        res.status(200).json(
            {
                message: "User Login Successful!",
                user: {
                        id: user._id,
                        email: user.email,
                        username: user.username
                      }
            })  
 
    } catch (error) {
        res.status().json(
            {
                message: "Internal Server Error"
            })
    }
}

const logoutUser = async (req, res) =>  
    {
        try {
            const { email } = req.body;

            const user = await User.findOne({
                email
            });
            if(!user) 
                {
                    return res.status(404).json({
                    message: "User not found!" 
                });
                }

                res.status(200).json({
                    message: "User logged out successfully!"
                });
        } catch (error) {
            res.status(500).json({
                message: "Internal Server Error", error
            });
        }
    }

export {registerUser, 
        loginUser, 
        logoutUser };