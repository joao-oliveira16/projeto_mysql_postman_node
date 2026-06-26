import {conexao} from '../conexao.js'

async function inserirCliente(infos) {
    const data = [[
        infos.nome,
        infos.logradouro,
        infos.numero,
        infos.id_status,
        infos.limite_de_credito
    ]]

    const sql = `
        INSERT INTO Cliente
        (nome, logradouro, numero, id_status, limite_de_credito)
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

export {inserirCliente}
