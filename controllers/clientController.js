const Client = require("../models/Client");
//clientController

exports.getClients = async(req,res)=>{
    const clients = await Client.find();
    res.json(clients);
}

exports.createClient = async(req,res)=>{
    const client = new Client(req.body);
    await client.save();
    res.json(client);
}

exports.updateClient = async(req,res)=>{
    const client = await Client.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    );
    res.json(client);
}

exports.deleteClient = async(req,res)=>{
    await Client.findByIdAndDelete(req.params.id);
    res.json({message:"Client deleted"});
}