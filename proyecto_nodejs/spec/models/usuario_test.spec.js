var mongoose = require('mongoose');
var Bicicleta = require('../../models/bicicleta');
var Usuario = require('../../models/usuario');
var Reserva = require('../../models/reserva');

describe('Testing Usuarios', function() {
    beforeAll(async function() {
        var mongoDB = 'mongodb://localhost/testdb';
        await mongoose.connect(mongoDB);
        console.log('We are connected to test database!');
    });

    afterEach(async function() {
        await Reserva.deleteMany({});
        await Usuario.deleteMany({});
        await Bicicleta.deleteMany({});
    });

    afterAll(async function() {
        await mongoose.connection.close();
    });

    describe('Cuando un Usuario reserva una bici', () => {
        it('debe existir la reserva', async () => {
            const usuario = new Usuario({ nombre: 'Ezequiel' });
            await usuario.save();

            const bicicleta = new Bicicleta({ code: 1, color: 'verde', modelo: 'urbana' });
            await bicicleta.save();

            var hoy = new Date();
            var manana = new Date();
            manana.setDate(hoy.getDate() + 1);

            await usuario.reservar(bicicleta._id, hoy, manana);

            const reservas = await Reserva.find({}).populate('bicicleta').populate('usuario');
            console.log(reservas[0]);

            expect(reservas.length).toBe(1);
            expect(reservas[0].diasDeReserva()).toBe(2);
            expect(reservas[0].bicicleta.code).toBe(1);
            expect(reservas[0].usuario.nombre).toBe(usuario.nombre);
        });
    });
});
