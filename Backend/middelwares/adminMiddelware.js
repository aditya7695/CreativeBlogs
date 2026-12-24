

export const adminMiddelware = (req, res, next) => {
    try {

       if(req.user.role !== 'admin'){
        return res.status(403).json({
            Success : false,
            Message : "You are not authorized to access this , get Admin authorization"
        })
       }
       return next();
    } catch (error) {
        return res.status(500).json({
            status: false,
            error: error.message
        });
    }
};