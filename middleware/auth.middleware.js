function authMiddleware(req,res,next){
    const statusLog = req.query.statusLog
    console.log('Valor do statusLog',statusLog)

    if(statusLog !== "true"){
        return res.status(400).json({message: "Acesso negado!  Faça o login"})
    }

    next()
}

module.exports = authMiddleware