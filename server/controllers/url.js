const {nanoid} = require('nanoid');
const {URL} = require('../models/url');

async function handleGenerateNewURL(req,res){
    const body = req.body;
    if(!body.url) return res.status(400).json({erroe:'url is req'})
    const shortId = nanoid(8);
     await URL.create({
        shortId : shortId,
        redirectURL : body.url,
        visitHistory :[],
     });
     return res.json({id :shortId});
}
module.exports = {handleGenerateNewURL};