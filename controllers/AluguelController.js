import Veiculo from '../models/veiculo.js'
import Aluguel from '../models/aluguel.js'

export default class AluguelController {

    constructor() {
        this.openAdd = async (req, res) => {
            const veiculos = await Veiculo.find({})
            const veiculoSelecionado = req.query.veiculo || ''

            res.render('agendamento', {
                title: 'AutoLoca - Agendar Aluguel',
                veiculos,
                veiculoSelecionado
            })
        }

        this.add = async (req, res) => {
            const { veiculo, data, dias } = req.body
            const veiculoEncontrado = await Veiculo.findById(veiculo)
            const valorTotal = veiculoEncontrado.precopordia * Number(dias)

            await Aluguel.create({
                veiculo: veiculoEncontrado._id,
                data: new Date(data),
                valor: valorTotal
            })

            res.redirect('/meus-alugueis')
        }

        this.list = async (req, res) => {
            const alugueis = await Aluguel.find({})
                .populate('veiculo')
                .sort({ data: -1 })

            res.render('meus-alugueis', {
                title: 'AutoLoca - Meus Aluguéis',
                alugueis
            })
        }
    }
}