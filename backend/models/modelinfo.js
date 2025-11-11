const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const model_schema = new Schema({
    id:{type:Number,required:true},
    gender:{type:String,required:true},
    age:{type:Number,required:true},
    height:{type:Number,required:true},
    weight:{type:Number,required:true},
    bmi:{type:Number,required:true},
    bmi_category:{type:String,required:true}
},{timestamps:true});


module.exports = mongoose.model('Nutrition_reccomendation',model_schema);
