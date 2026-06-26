import { conexao } from '../conexao.js'

async function buscarStatus() {
    const sql = `SELECT * FROM tbl_status`

    const conn = await conexao()

    try {
        const [rows] = await conn.query(sql)
        await conn.end()
        return rows
    } catch (err) {
        throw err
    }
}

export { buscarStatus }