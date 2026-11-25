import Veiculo from '../models/veiculo.js'

export default class VeiculoController {

    constructor() {
        this.list = async (req, res) => {
            const veiculos = await Veiculo.find({})
            res.render('index', {
                title: 'AutoLoca - Veículos',
                veiculos,
                clienteLogado: req.session.cliente || null
            })
        }
    }
}