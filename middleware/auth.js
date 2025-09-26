const jwt = require("jsonwebtoken");
const secretkey = "s3cret";


function authentication(req, res, next){
    const authHeader = req.header.authrization;
     if (!authHeader){
        return res.status(401).json({message: "unauthorized. missing token "});
     }

     const token = authHeader.split("")[1];
     jwt.verify(token, secretkey, (err, decoded)=>{
        if (err) {
            return res.status(401).json({message: "unauthoerized. Invalid token."});

        }
        req.user = decoded;
        next();
        });

     }

     module.exports = authentication;
     