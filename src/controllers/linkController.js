const makeCode=require("../utils/makeCode");
const links = require("../data/linkStore");
const { link } = require("../app");

async function createLink(req,res){
    const {url}=req.body;

    if (!url) {
        return res.status(400).json({
            message: "URL is required"
        });
    }

    try {
        const parsedUrl = new URL(url);

        if (!["http:", "https:"].includes(parsedUrl.protocol)) {
            return res.status(400).json({
                message: "Only HTTP and HTTPS URLs are allowed"
            });
        }
    } catch (error) {
        return res.status(400).json({
            message: "Invalid URL"
        });
    }

    let code;

    do {
        code = makeCode();
    } while (links.some(link => link.code === code));

    const newLink={
        code,
        url,
        createdAt: new Date()
    };

    links.push(newLink);
    res.status(201).json(newLink);
};

async function getAllLinks(req,res) {
    res.status(200).json(links);
};

async function getLinkByCode(req,res) {
    const {code}=req.params;

    const link=links.find(item=>item.code===code);

    if(!link){
        return res.status(404).json({
            message:"Short Url not found"
        });
    }

    return res.redirect(link.url);
}

async function getLinkDetails(req,res) {
    const{code}=req.params;
    const link=links.find(item=>item.code===code);

    if(!link){
        return res.status(404).json({
            message:"Shor URL not found"
        })
    }
    return res.status(200).json(link);
}
module.exports={createLink,getAllLinks,getLinkByCode,getLinkDetails};