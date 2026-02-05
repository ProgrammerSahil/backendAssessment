import mongoose from 'mongoose';

const productScehma = new mongoose.Schema({
    name: {type:String, required: true},
    description: {type: String, required: true},
    price: {type: Number, required: true},
    stock: {type: Number, required: true},
    category: {type: String}
});

const productModel = mongoose.model("Product", productScehma);

export default productModel;