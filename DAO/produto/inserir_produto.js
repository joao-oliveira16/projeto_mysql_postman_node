import { conexao } from '../conexao.js'

async function inserirProduto(infos) {
    const data = [[
        infos.nome,
        infos.classificacao,
        infos.preco,
        infos.id_categoria
    ]]

    const sql = `
        INSERT INTO Produtos
        (nome, classificacao, preco, id_categoria)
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

export { inserirProduto }