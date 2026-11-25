import Cliente from '../models/cliente.js'

export default class ClienteController {

    constructor() {
        this.openLogin = async (req, res) => {
            res.render('login', {
                title: 'AutoLoca - Login e Cadastro',
                erro: null,
                clienteLogado: req.session.cliente || null
            })
        }

        this.add = async (req, res) => {
            const novoCliente = await Cliente.create({
                nome: req.body.nome,
                numero: req.body.numero,
                cpf: req.body.cpf,
                cnh: req.body.cnh,
                senha: req.body.senha
            })

            req.session.cliente = {
                id: novoCliente._id,
                nome: novoCliente.nome
            }

            res.redirect('/')
        }

        this.login = async (req, res) => {
            const { cpf, senha } = req.body
            const cliente = await Cliente.findOne({ cpf, senha })

            if (!cliente) {
                return res.render('login', {
                    title: 'AutoLoca - Login e Cadastro',
                    erro: 'CPF ou senha inválidos!',
                    clienteLogado: null
                })
            }

            req.session.cliente = {
                id: cliente._id,
                nome: cliente.nome
            }

            res.redirect('/')
        }

        this.logout = async (req, res) => {
            req.session.destroy()
            res.redirect('/')
        }
    }
}