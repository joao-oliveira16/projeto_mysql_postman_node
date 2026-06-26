import { conexao } from '../conexao.js'

async function inserirCategoria(infos) {
    const sql = `
        INSERT INTO Categoria (tipo)
        VALUES (?)
    `

    const conn = await conexao()

    try {
        const [results] = await conn.query(sql, [infos.tipo])
        await conn.end()
        return results
    } catch (err) {
        throw err
    }
}

export { inserirCategoria }