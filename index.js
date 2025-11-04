import express from 'express';
import pool from './servico/conexao.js'
import { retornaCampeonatos } from './servico/retornaCampeonatos_servicos.js';

const port = 8080;
const app = express();

app.get('/campeonatos', async (req, res) => {
    const campeonatos = await retornaCampeonatos();
    res.json(campeonatos)
})

app.listen(port, async() =>{
    const data = new Date();
    console.log(`servidor iniciado na porta ${port} em ${data}`);

    const conexao = await pool.getConnection();
    console.log(conexao.threadId);
    conexao.release();
})

