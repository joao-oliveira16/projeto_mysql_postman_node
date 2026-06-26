import { conexao } from '../conexao.js'

async function inserirStatus(infos) {
    const data = [[infos.nome]]

    const sql = `
        INSERT INTO tbl_status (nome)
        VALUES ?
    `

    const conn = await conexao()

    try {
        const [results] = await conn.query(sql, [data])

        await conn.end()
        return results
    } catch (err) {
        throw err
    }
}

export { inserirStatus }