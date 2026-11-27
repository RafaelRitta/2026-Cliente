import Veiculo from '../models/veiculo.js'
import Aluguel from '../models/aluguel.js'

export default class AluguelController {

    constructor() {
        this.openAdd = async (req, res) => {
            if (!req.session.cliente) {
                return res.redirect('/login')
            }

            const veiculos = await Veiculo.find({})
            const veiculoSelecionado = req.query.veiculo || ''

            res.render('agendamento', {
                title: 'AutoLoca - Agendar Aluguel',
                veiculos,
                veiculoSelecionado,
                clienteLogado: req.session.cliente
            })
        }

        this.add = async (req, res) => {
            if (!req.session.cliente) {
                return res.redirect('/login')
            }

            const { veiculo, data, dias } = req.body
            const veiculoEncontrado = await Veiculo.findById(veiculo)
            const valorTotal = veiculoEncontrado.precopordia * Number(dias)

            await Aluguel.create({
                cliente: req.session.cliente.id,
                veiculo: veiculoEncontrado._id,
                data: new Date(data),
                valor: valorTotal
            })

            res.redirect('/meus-alugueis')
        }

        this.list = async (req, res) => {
            if (!req.session.cliente) {
                return res.redirect('/login')
            }

            const alugueis = await Aluguel.find({ cliente: req.session.cliente.id })
                .populate('veiculo')
                .sort({ data: -1 })

            res.render('meus-alugueis', {
                title: 'AutoLoca - Meus Aluguéis',
                alugueis,
                clienteLogado: req.session.cliente
            })
        }
    }
}