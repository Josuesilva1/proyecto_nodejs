const mongoose = require('mongoose');
const Schema = mongoose.Schema;

/** Esquema de Token para verificación de cuenta por correo electrónico. Almacena un código temporal vinculado a un usuario recién registrado.
 */
const TokenSchema = new Schema({
    // Referencia al _id del usuario propietario de este token (relación con el modelo 'Usuario')
    _userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Usuario'
    },
    // Cadena aleatoria única (generada con crypto) que se enviará en el enlace de activación
    token: {
        type: String,
        required: true
    },
    // Fecha de creación con índice TTL (Time-To-Live) MongoDB eliminará automáticamente este documento tras 43,200 segundos (12 horas)
    createdAt: {
        type: Date,
        required: true,
        default: Date.now,
        expires: 43200
    }
});

// Exportamos el modelo token para utilizarlo en los controladores de registro y verificación
module.exports = mongoose.model('Token', TokenSchema);