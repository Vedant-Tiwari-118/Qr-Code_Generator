const express = require("express");
var QRCode = require('qrcode');
const Path = require("path");

const app = express();

app.set("view engine" , "ejs");
app.set("views" , Path.join(__dirname , "views"));

app.use(express.json());
app.use(express.urlencoded({extended:true}))


app.get("/qrcode" , (req, res)=>{
res.render("form.ejs");
})

app.post("/qrcode" , (req, res) =>{
    const url = req.body.url;
    QRCode.toDataURL(url , (err , QRUrl)=>{
        if(err) res.send("something went wrong")
            res.render("qr.ejs" , {QRUrl});
    })

})

app.listen(5000);
console.log("running ...")