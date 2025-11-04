import express from 'express';
import pool from './servico/conexao.js'
import { retornaCampeonatos, retornaCampeonatosID } from './servico/retornaCampeonatos_servicos.js';


const app = express();

app.get('/campeonatos', async (req, res) => {
    const campeonatos = await retornaCampeonatos();
    res.json(campeonatos);
})

app.get('/campeonatos/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    const campeonatos = await retornaCampeonatosID(id);
    if(!isNaN(id)){
    if (campeonatos.length > 0){
        res.json(campeonatos);
    }else{
        res.status(404).json({mensagem: "nenhum campeonato encontrado"})
    }
    }else{
    res.status(400).json({mensagem: "Requisiçaõ invalida"})
}
});


app.get('/campeonatos', async (req, res) => {
    let campeonatos;
    const ano = req.query.ano;

        if (typeof ano === 'undefined' || ano === ''){
            campeonatos= await retornaCampeonatos();
        }else if(!isNaN(ano)){
            campeonatos = await retornaCampeonatosAnot(ano);
        }else {
            res.status(400).json({mensagem: "requisição invalida"})
        }
        
        if (campeonatos.length > 0) {
            res.json(campeonatos);
        } else {
            res.status(404).json({mensagem: "Nenhum campeonato encontrado"});
        }
        
});

app.listen(8080, async () =>{
    const data = new Date();
    console.log("servidor node iniciado em: " +data);

    const conexao = await pool.getConnection();
    console.log(conexao.threadId);
    conexao.release();
})

