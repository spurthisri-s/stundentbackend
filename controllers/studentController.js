const Student=require('../models/Student');
exports.create=async(req,res)=>res.json(await Student.create(req.body));
exports.getAll=async(req,res)=>res.json(await Student.find());
exports.getOne=async(req,res)=>res.json(await Student.findById(req.params.id));
exports.update=async(req,res)=>res.json(await Student.findByIdAndUpdate(req.params.id,req.body,{new:true}));
exports.remove=async(req,res)=>res.json(await Student.findByIdAndDelete(req.params.id));