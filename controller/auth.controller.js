const Usuario = require('../models/Usuario')

const login = async(req,res)=>{
     const valores = req.body

     if(!valores.email || !valores.senha){
        res.status(400).json({message: "para login, digite emial e senha"})
     }

     try{
        const dados = await Usuario.findOne({where: {email: valores.email}})

        if(!dados){
            res.status(404).json({message: "Usuario nao encontrado"})
        }
        if(valores.senha === dados.senha){
            res.status(200).json({message: 'login realizado co sucesso',
                statusLog:true,
                nome = dados.nome
            })
        }else{
            res.status(401).json({message: "senha incorreta! Tente novamente "})
        }

     }catch(err){
        res.status(500).json({message: 'Erro ao tentar fazer o login'})
     }
}

module.exports = { login }