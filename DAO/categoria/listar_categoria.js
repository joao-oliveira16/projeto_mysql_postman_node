import { conexao } from '../conexao.js'

async function buscarCategorias() {
    const sql = `SELECT * FROM Categoria`

    const conn = await conexao()

    try {
        const [rows] = await conn.query(sql)
        await conn.end()
        return rows
    } catch (err) {
        throw err
    }
}

export { buscarCategorias }