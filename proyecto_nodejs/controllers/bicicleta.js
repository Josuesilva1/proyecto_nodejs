var Bicicleta = require('../models/bicicleta');

exports.bicicleta_list = async function(req, res) {
    try {
        const bicis = await Bicicleta.allBicis();
        res.render('bicicletas/index', { bicis: bicis });
    } catch (err) {
        res.status(500).send(err.message);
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

exports.bicicleta_create_get = function(req, res) {
    res.render('bicicletas/create');
};

exports.bicicleta_create_post = async function(req, res) {
    try {
        var bici = new Bicicleta({
            code: req.body.code,
            color: req.body.color,
            modelo: req.body.modelo,
            ubicacion: [req.body.lat, req.body.lng]
        });

        await Bicicleta.add(bici);
        res.redirect('/bicicletas');
    } catch (err) {
        res.status(500).send(err.message);
    }
};

exports.bicicleta_update_get = async function(req, res) {
    try {
        const bici = await Bicicleta.findByCode(req.params.code);
        res.render('bicicletas/update', { bici: bici });
    } catch (err) {
        res.status(500).send(err.message);
    }
};

exports.bicicleta_update_post = async function(req, res) {
    try {
        const bici = await Bicicleta.findByCode(req.params.code);
        bici.code = req.body.code;
        bici.color = req.body.color;
        bici.modelo = req.body.modelo;
        bici.ubicacion = [req.body.lat, req.body.lng];

        await bici.save();
        res.redirect('/bicicletas');
    } catch (err) {
        res.status(500).send(err.message);
    }
};

exports.bicicleta_delete_post = async function(req, res) {
    try {
        await Bicicleta.removeByCode(req.body.code);
        res.redirect('/bicicletas');
    } catch (err) {
        res.status(500).send(err.message);
    }
};