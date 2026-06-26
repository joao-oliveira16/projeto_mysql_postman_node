import express from 'express'
// Importando as funções lógicas do banco de dados (vamos criá-las no passo abaixo)
// import { listarClientes, buscarClientePorId, inserirCliente, atualizarCliente, deletarCliente } from './DAO/cliente/buscar_cliente.js'
import { buscarCliente, buscarClientes } from './DAO/cliente/buscar_cliente.js'
import { inserirCliente } from './DAO/cliente/inserir_cliente.js'
import { inserirStatus } from './DAO/status/inserir_status.js'
import { buscarStatus } from './DAO/status/listar_status.js'
import { inserirProduto } from './DAO/produto/inserir_produto.js'
import { buscarProdutos } from './DAO/produto/listar_produto.js'
import { buscarCategorias } from './DAO/categoria/listar_categoria.js'
import { inserirCategoria } from './DAO/categoria/inserir_categoria.js'

const app = express()

// Middleware obrigatório para o Express conseguir ler o corpo (body) das requisições em formato JSON
app.use(express.json())

// Rota Base
app.get('/', (req, res) => {
    res.json({ mensagem: 'API de Estacionamento Rodando perfeitamente!' })
})

// 1. CONSULTAR TODOS (GET)
app.get('/cliente', async (req, res) => {
    try {
        const clientes = await buscarClientes()
        res.json(clientes)
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao listar clientes', detalhes: erro.message })
    }
})

// 2. CONSULTAR POR ID (GET)
app.get('/cliente/:id', async (req, res) => {
    try {
        const { id } = req.params
        const cliente = await buscarClientePorId(id)
        if (!cliente) {
            return res.status(404).json({ erro: 'Cliente não encontrado' })
        }
        res.json(cliente)
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao buscar cliente', detalhes: erro.message })
    }
})

// 3. INCLUSÃO / CADASTRO (POST)
app.post('/cliente', async (req, res) => {
    try {
        const {
            nome,
            logradouro,
            numero,
            id_status,
            limite_de_credito
        } = req.body

        const resultado = await inserirCliente({
            nome,
            logradouro,
            numero,
            id_status,
            limite_de_credito
        })

        res.status(201).json(resultado)

    } catch (erro) {
        res.status(500).json({
            erro: erro.message
        })
    }
})

// verificar status
app.get('/status', async (req, res) => {
    try {
        const status = await buscarStatus()
        res.json(status)
    } catch (erro) {
        res.status(500).json({
            erro: 'Erro ao listar status',
            detalhes: erro.message
        })
    }
})


// inserir status
app.post('/status', async (req, res) => {
    try {
        const { nome } = req.body

        if (!nome) {
            return res.status(400).json({
                erro: 'O campo nome é obrigatório'
            })
        }

        const resultado = await inserirStatus({ nome })

        res.status(201).json({
            mensagem: 'Status cadastrado com sucesso!',
            id: resultado.insertId
        })

    } catch (erro) {
        res.status(500).json({
            erro: erro.message
        })
    }
})

// verificar produtos
app.get('/produtos', async (req, res) => {
    try {
        const produtos = await buscarProdutos()
        res.json(produtos)
    } catch (erro) {
        res.status(500).json({
            erro: 'Erro ao listar produtos',
            detalhes: erro.message
        })
    }
})

// inserir produtos
app.post('/produtos', async (req, res) => {
    try {
        const {
            nome,
            classificacao,
            preco,
            id_categoria
        } = req.body

        if (!nome || !preco || !id_categoria) {
            return res.status(400).json({
                erro: 'Campos obrigatórios: nome, preco e id_categoria'
            })
        }

        const resultado = await inserirProduto({
            nome,
            classificacao,
            preco,
            id_categoria
        })

        res.status(201).json({
            mensagem: 'Produto cadastrado com sucesso!',
            id: resultado.insertId
        })

    } catch (erro) {
        res.status(500).json({
            erro: 'Erro ao inserir produto',
            detalhes: erro.message
        })
    }
})

// listar tabela categoria
app.get('/categoria', async (req, res) => {
    try {
        const categorias = await buscarCategorias()
        res.json(categorias)
    } catch (erro) {
        res.status(500).json({
            erro: 'Erro ao listar categorias',
            detalhes: erro.message
        })
    }
})

// inserir categoria
app.post('/categoria', async (req, res) => {
    try {
        const { tipo } = req.body

        if (!tipo) {
            return res.status(400).json({
                erro: 'O campo tipo é obrigatório'
            })
        }

        const resultado = await inserirCategoria({ tipo })

        res.status(201).json({
            mensagem: 'Categoria cadastrada com sucesso!',
            id: resultado.insertId
        })

    } catch (erro) {
        res.status(500).json({
            erro: 'Erro ao inserir categoria',
            detalhes: erro.message
        })
    }
})

// 4. ATUALIZAÇÃO (PUT)
app.put('/cliente/:id', async (req, res) => {
    try {
        const { id } = req.params
        const { nome, logradouro, numero, id_status, limite_de_credito } = req.body

        const resultado = await atualizarCliente(id, { nome, logradouro, numero, id_status, limite_de_credito })
        
        if (resultado.affectedRows === 0) {
            return res.status(404).json({ erro: 'Cliente não encontrado para atualização.' })
        }

        res.json({ mensagem: 'Cliente atualizado com sucesso!' })
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao atualizar cliente', detalhes: erro.message })
    }
})

// 5. DELEÇÃO (DELETE)
app.delete('/cliente/:id', async (req, res) => {
    try {
        const { id } = req.params
        const resultado = await deletarCliente(id)

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ erro: 'Cliente não encontrado para exclusão.' })
        }

        res.json({ mensagem: `Cliente com ID ${id} deletado com sucesso!` })
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao deletar cliente', detalhes: erro.message })
    }
})

// Inicialização do Servidor
app.listen(3000, () => {
  console.log('🚀 Server is running on http://localhost:3000')
})
