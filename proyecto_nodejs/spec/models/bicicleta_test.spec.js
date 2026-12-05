var mongoose = require('mongoose');
var Bicicleta = require('../../models/bicicleta');

describe('Testing Bicicletas', function() {
    beforeAll(async function() {
        var mongoDB = 'mongodb://localhost/testdb';
        await mongoose.connect(mongoDB);
        console.log('We are connected to test database!');
    });

    afterEach(async function() {
        await Bicicleta.deleteMany({});
    });

    afterAll(async function() {
        await mongoose.connection.close();
    });

    describe('Bicicleta.createInstance', () => {
        it('crea una instancia de Bicicleta', () => {
            var bici = Bicicleta.createInstance(1, 'verde', 'urbana', [-34.5, -54.1]);

            expect(bici.code).toBe(1);
            expect(bici.color).toBe('verde');
            expect(bici.modelo).toBe('urbana');
            expect(bici.ubicacion[0]).toEqual(-34.5);
            expect(bici.ubicacion[1]).toEqual(-54.1);
        });
    });

    describe('Bicicleta.allBicis', () => {
        it('comienza vacia', async () => {
            const bicis = await Bicicleta.allBicis();
            expect(bicis.length).toBe(0);
        });
    });

    describe('Bicicleta.add', () => {
        it('agrega solo una bici', async () => {
            var aBici = new Bicicleta({ code: 1, color: 'verde', modelo: 'urbana' });
            await Bicicleta.add(aBici);

            const bicis = await Bicicleta.allBicis();
            expect(bicis.length).toEqual(1);
            expect(bicis[0].code).toEqual(aBici.code);
        });
    });

    describe('Bicicleta.findByCode', () => {
        it('debe devolver la bici con code 1', async () => {
            const bicisInicial = await Bicicleta.allBicis();
            expect(bicisInicial.length).toBe(0);

            var aBici = new Bicicleta({ code: 1, color: 'verde', modelo: 'urbana' });
            await Bicicleta.add(aBici);

            var aBici2 = new Bicicleta({ code: 2, color: 'roja', modelo: 'urbana' });
            await Bicicleta.add(aBici2);

            const targetBici = await Bicicleta.findByCode(1);
            expect(targetBici.code).toBe(aBici.code);
            expect(targetBici.color).toBe(aBici.color);
            expect(targetBici.modelo).toBe(aBici.modelo);
        });
    });
});