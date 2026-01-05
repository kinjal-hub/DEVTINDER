const express = require("express");
const { validateSignUpData } = require("../utils/validation");
const User = require("../models/user");
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken");
const {userauth} = require("../middlewares/auth");

const authRouter = express.Router();
authRouter.post ('/signup', async (req, res) => {
   try {

   // validation  of  data
       
       validateSignUpData(req);

     const  { firstName, lastName, emailId, password } = req.body;

   // encrypt the  password
       
       const  passwordHash = await  bcrypt.hash(password, 10);
       console.log(passwordHash);
   
 //create  instance  of  the  new  User

//  const  user = new User(req.body);
const user = new  User ({
    firstName,
    lastName,
    emailId,
    password: passwordHash
});

  await user.save();
  res.send("user  Added  successfully......");
   }
   catch(err){
    res.status(400).send("Error:" + err.message);
   }
});

authRouter.post('/login', async (req, res) => {
try{
    const { emailId, password } = req.body;

    const  user = await User.findOne({ emailId: emailId});
    if(!user)
    {
        throw new Error("Emailid  is  not  present  in DB");
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if(isPasswordValid)
    {
         // Create  Jwt  token
          const  token = await jwt.sign({ _id : user._id}, "DEV@Tinder$790", { expiresIn: "1h", });
          console.log(token);

        //  Add token  and  send  response  bact  to user 
        res.cookie("token", token, {
            expires:new  Date(Date.now() + 1 +3600000),
        });
        res.send("Login  sucessful!!!")
    } else {
        throw  new  Error("Invalid  Credential");
    }
} catch (err)
{
    res.status(400).send("ERROR:" + err.message);
}

});

authRouter.post('/logout', async (req, res) => {
   res.cookie("token", null, {
    expires: new  Date(Date.now()),
   });

   res.send("Logout  sucessful!!!");
});


module.exports = authRouter;