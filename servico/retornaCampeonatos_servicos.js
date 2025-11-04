import pool from './conexao'

export async function retornaCampeonatos() {
    const conexao = await pool.getConnection();
    const campeonatos_tb = await conexao.query('SELECT id, campeao, vice, ano FROM campeonatos');
    const campeonatos= campeonatos_tb[0];
    conexao.relese();
    return campeonatos;
}