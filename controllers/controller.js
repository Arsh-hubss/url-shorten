const { nanoid } = require("nanoid");
const Url = require("../models/Url");

//create shorten url
const shortenUrl = async(req,res)=>{
    try{
const { url } = req.body;
const shortId = nanoid(6);

const newUrl = new Url({
    shortId: shortId,
    originalUrl: url
});

await newUrl.save();
res.status(200).json({
    shortUrl: `https://localhost:5000/${shortId}`
})
}catch(error){
    res.status(500).json({ error: error.message})}

}

//get redicting to the orginal url
const redirection = async(req,res)=>{
    try{
    const { shortId } = req.params;
 
    const url =  await Url.findOne({shortId});

    if(!url){
        return res.status(404).json({error: "Not found"});
    }

    res.redirect(url.originalUrl) 
}catch(error){
    res.status(500).json({error: error.message});
}
}

module.exports = {
    shortenUrl,
    redirection,
}
