const jwt = require("jsonwebtoken");
const secretKey  = "ram@123";

const jwtMiddleware = (req , res, next) =>{
    const authHeader = req.headers.authorization;
    if(!authHeader){
        return res.status(401).json({msg : "not authorized"});

    
    }
    const token = authHeader.split(" ")[1];
    if(!token){
        return res.status(404).json({msg : "token not found"});

    }

    try {
        const decode = jwt.verify(token , secretKey);
         console.log("Decoded Token Data:", decode);
        req.userdata  = decode;
        next();
    } catch (error) {
        res.status(500).json({msg : "internal server error"})
    }
}

const authorizerole = (...roles) =>{
  return (req , res , next) =>{
    console.log(roles)
    // console.log(req.userdata.role)
    if(!roles.includes(req.userdata.role) ){
        return res.json({msg : "access denied"})
    }
    next();
  }
};


function createToken (user){
    return jwt.sign( {
        id: user._id,
        email: user.email,
        role: user.role
      } , secretKey , 
      {expiresIn : "500m"});
}

module.exports = {jwtMiddleware ,authorizerole,createToken}