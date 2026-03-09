const Invoice = require("../models/Invoice");

exports.getInvoices = async(req,res)=>{
    const invoices = await Invoice.find().populate("client");
    res.json(invoices);
}

exports.createInvoice = async(req,res)=>{
    const invoice = new Invoice(req.body);
    await invoice.save();
    res.json(invoice);
}

exports.updateStatus = async(req,res)=>{
    const invoice = await Invoice.findByIdAndUpdate(
        req.params.id,
        {status:req.body.status},
        {new:true}
    );
    res.json(invoice);
}