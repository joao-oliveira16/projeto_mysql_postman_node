import { conexao } from '../conexao.js'

async function buscarProdutos() {
    const sql = `SELECT * FROM Produtos`

    const conn = await conexao()

    try {
        const [rows] = await conn.query(sql)
        await conn.end()
        return rows
    } catch (err) {
        throw err
    }
}

export { buscarProdutos }