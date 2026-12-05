var Bicicleta = require('../../models/bicicleta');

exports.bicicleta_list = async function(req, res) {
    try {
        const bicis = await Bicicleta.allBicis();
        res.status(200).json({
            bicicletas: bicis
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.bicicleta_watch_get = async function(req, res) {
    try {
        const bici = await Bicicleta.findByCode(req.params.code);
        if (!bici) {
            return res.status(404).send('Bicicleta no encontrada');
        }
        res.render('bicicletas/watch', { bici: bici });
    } catch (err) {
        res.status(500).send(err.message);
    }
};

exports.bicicleta_create = async function(req, res) {
    try {
        var bici = new Bicicleta({
            code: req.body.code,
            color: req.body.color,
            modelo: req.body.modelo,
            ubicacion: [req.body.lat, req.body.lng]
        });

        await Bicicleta.add(bici);
        res.status(200).json({
            bicicleta: bici
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.bicicleta_delete = async function(req, res) {
    try {
        await Bicicleta.removeByCode(req.body.code);
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.bicicleta_update = async function(req, res) {
    try {
        const bici = await Bicicleta.findByCode(req.body.code);
        if (!bici) {
            return res.status(404).json({ error: 'Bicicleta no encontrada' });
        }

        bici.color = req.body.color;
        bici.modelo = req.body.modelo;
        bici.ubicacion = [req.body.lat, req.body.lng];
        await bici.save();

        res.status(200).json({
            bicicleta: bici
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

