const catalyst = require('zcatalyst-sdk-node');

const userValidation = (req,res,next) => {
    var capp = catalyst.initialize(req); 
    let userManagement = capp.userManagement(); 
    let userPromise = userManagement.getCurrentUser();
    userPromise.then(currentUser => 
    { 
        if(currentUser.user_id)
            next();
        else
            return res.status(404).json("Plese login to continue");
    }).catch(err=>{return res.status(404).json({hii:"userValidation",error: err})})
}

module.exports={userValidation};