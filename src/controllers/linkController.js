const makeCode=require("../utils/makeCode");
const links = require("../data/linkStore");
const { link } = require("../app");


async function createLink(req, res) {
    const { url, alias, expiresAt } = req.body;

    if (typeof url !== "string" || !url.trim()) {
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

    let expirationDate;

    if (expiresAt !== undefined) {
        expirationDate = new Date(expiresAt);

        if (Number.isNaN(expirationDate.getTime())) {
            return res.status(400).json({
                message: "Invalid expiration date"
            });
        }
    }

    let code;

    if (alias !== undefined) {
        if (
            typeof alias !== "string" ||
            !/^[a-zA-Z0-9-]{3,20}$/.test(alias)
        ) {
            return res.status(400).json({
                message: "Alias must contain 3-20 letters, numbers or hyphens"
            });
        }

        const reservedAliases = ["api", "details"];

        if (reservedAliases.includes(alias.toLowerCase())) {
            return res.status(400).json({
                message: "This alias is reserved"
            });
        }

        const aliasExists = links.some(
            link => link.code.toLowerCase() === alias.toLowerCase()
        );

        if (aliasExists) {
            return res.status(409).json({
                message: "Alias is already taken"
            });
        }

        code = alias;
    } else {
        do {
            code = makeCode();
        } while (
            links.some(link => link.code.toLowerCase() === code.toLowerCase())
        );
    }

    const newLink = {
        code,
        url,
        createdAt: new Date(),
        ...(expirationDate && { expiresAt: expirationDate })
    };

    links.push(newLink);

    return res.status(201).json(newLink);
}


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
    if (
        link.expiresAt &&
        new Date() >= new Date(link.expiresAt)
    ) {
        return res.status(410).json({
            message: "This short URL has expired"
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
async function updateLink(req, res) {
    const { code } = req.params;
    const { url } = req.body;

    // Find the existing link
    const link = links.find(item => item.code === code);

    if (!link) {
        return res.status(404).json({
            message: "Short URL not found"
        });
    }

    // Validate URL
    if (typeof url !== "string" || !url.trim()) {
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

    // Update the original URL
    link.url = url;
    link.updatedAt = new Date();

    return res.status(200).json({
        message: "Link updated successfully",
        link
    });
}

async function deleteLink(req, res) {
    const { code } = req.params;

    // Find the link
    const linkIndex = links.findIndex(
        item => item.code === code
    );

    // Check whether link exists
    if (linkIndex === -1) {
        return res.status(404).json({
            message: "Short URL not found"
        });
    }

    // Remove the link from the array
    links.splice(linkIndex, 1);

    return res.status(200).json({
        message: "Link deleted successfully"
    });
}


module.exports={createLink,getAllLinks,getLinkByCode,getLinkDetails,updateLink,deleteLink};