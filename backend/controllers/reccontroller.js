const Recmodel = require('../models/modelinfo');
const mongoose = require('mongoose');


//Fetching all entries
const getAllEntries = async(req, res) => {
    const recco = await Recmodel.find({}).sort({id:1});
    res.status(200).json(recco);
}


//Fetching a single entry
const getEntry = async(req,res) => {
    const {id}  = req.params
    const rec = await Recmodel.findOne({id});

    if(!rec)
    {
        res.status(404).json({error:"No such entry found"});
    }

    res.status(200).json(rec);
}

//Posting an entry
const createEntry = async(req, res) => {
    const{ id,gender,age,height,weight,bmi,bmi_category } = req.body;

    try{
        const newrec = await Recmodel.create({id,gender,age,height,weight,bmi,bmi_category});
        res.status(200).json(newrec);
    }
    catch(error){
        res.status(400).json({ error: error.message });
    }
}


//Deleting an entry
const deleteEntry = async(req,res) => {
    const {id}  = req.params
    const rec = await Recmodel.findOneAndDelete({id: Number(id)});

    if(!rec)
    {
        res.status(404).json({error:"No such entry found"});
    }

    res.status(200).json(rec);
}




//Updating an entry
const updateEntry = async(req,res) => {
    const {id}  = req.params
    const upd = await Recmodel.findOneAndUpdate({id: Number(id)},{...req.body});

    if(!upd)
    {
        res.status(404).json({error:"No such entry found"});
    }

    res.status(200).json(upd);
}



module.exports = {createEntry,getAllEntries,getEntry,deleteEntry,updateEntry};