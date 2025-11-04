import express from 'express';
import pool from './servico/conexao.js'
const port = 8080;
const app = express();

app.listen(port, async() =>{
    const data = new Date();
    console.log(`servidor iniciado na porta ${port} em ${data}`);

    const conexao = await pool.getConnection();
    console.log(conexao.threadId);
    conexao.release();
})