import * as z from "zod";
import jwt from "jsonwebtoken";

const User = z.object({
  email : z.email(),
  password: z.string()
});

const verifiyUserCredential = (req, res, next) => {
  try {
    const {email, password} = req.body; 
    User.parse({
      email,
      password
    })

    next()
  } catch(err) {
    return res.status(400).json({...err});
  }
}


const verifyJwt = (req, res, next) => {
  try {
    const token = req.headers['auth_token'];
    console.log(token);
    const decoded = jwt.verify(token, 'wrong-secret');
    req.headers.userId = decoded._id;
    next();
  } catch(err) {
    console.log(err);
    return res.status(401).json({
      message: "Invalid Token!"
    })
  }
};


export { verifiyUserCredential, verifyJwt };