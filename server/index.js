const express = require("express");
const urlRoute = require('./routes/url');
const URL= require('./models/url');

require('dotenv').config({
    path: require('path').join(__dirname, '../.env')
});
const { connectToMongo } = require("./connect")
console.log("start");
const app = express();
const PORT = 8001;
connectToMongo(process.env.MONGO_URI).then(()=>{
    console.log("database connected")
})

app.use(express.json());
app.use('/url',urlRoute);

app.get("/:shortId", async (req, res) => {
    const shortId = req.params.shortId;
    const entry = await URL.findOneAndUpdate(
        { shortId },
        {
            $push: {
                visitHistory: {
                    timestamp: Date.now()
                }
            }
        }
    );

    if (!entry) {
        return res.status(404).json({
            error: "Short URL not found"
        });
    }

    return res.redirect(entry.redirectURL);
});
app.listen(PORT,()=>{
    console.log(`Server started at PORT:${PORT}`);
})