const Payment = require("../models/Payment");

exports.createPayment = async(req,res)=>{

    const payment = new Payment(req.body);

    await payment.save();

    res.json(payment);
}

exports.getPayments = async(req,res)=>{

    const payments = await Payment.find().populate("invoice");

    res.json(payments);
}