import express from "express";
import axios from "axios";

const app = express();
const PORT = process.env.PORT || 8082;
const ApiUrl = "https://httpbin.org/ip";
let ipAddress = null;

app.use(express.json());

const GetComputerIP = async () => {
    try {
        const response = await axios.get(ApiUrl);
        //ipAddress = response.data;
        ipAddress = response.data.origin;
        //console.log("This is origin ", ipAddress);
        return true;
    } 
    catch (error) {
        console.error(`Cannot get IP address: ${error.message}`);
        return false;
    }
}

const RouteServer = async() => {
    app.get("/ip", (req, res) => {
        try{
            if (!ipAddress) {
                console.error("There is no IP address, cannot get");
                return res.status(500).json({error: "Failed to fetch IP address", message: "Network error description"});
            }

            res.json({ip: ipAddress, source: "httpbin.org"});
        }
        catch(error) {
            console.error(`Route error: ${error.message}`);
            return res.status(500).json({error: "Failed to fetch IP address", message: "Network error description"});
        }
    });
}

const StartServer = async () => {
    const dataIp = await GetComputerIP();

    if (!dataIp) {
        console.error("Cannot start server, no IP address");
        process.exit(1);
    }
    else {
        await RouteServer();

        const server = app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
            console.log(`IP address fetched ${ipAddress}`);
        });

        server.on("error", (error) => {
            console.error(`Cannot start server: ${error.message}`);
        })
    }
}

StartServer();
