const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB conectado correctamente a ResiOne');
  } catch (err) {
    console.log('Error conectando a MongoDB', err);
    process.exit(1);
  }
};

module.exports = connectDB;
