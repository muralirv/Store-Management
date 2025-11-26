const catalyst = require('zcatalyst-sdk-node');

const authorizeRoles = (req,res,next) => {
    var capp = catalyst.initialize(req); 
    let userManagement = capp.userManagement(); 
    let userPromise = userManagement.getCurrentUser(); 
    console.log(userPromise)
    userPromise.then(currentUser => 
    { 
        if(currentUser.role_details.role_name!=="Employee")
            next();
        else
            return res.status(403).json({message:"Access Denied"});
    }).catch(err=>{return res.status(404).json({hii:"userValidation",error: err})})
}

module.exports={authorizeRoles};