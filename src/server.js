require("dotenv").config();

const dns = require("dns");

dns.setServers([
    "8.8.8.8",
    "1.1.1.1"
]);

const connectDB = require("./database/connectDB");

const app = require("./app");

const PORT = process.env.PORT || 4001

const startServer = async () => {
    try {
        await connectDB();

        app.on("error", (error) => {
            console.log(`ERROR`, error);
            throw error;
        });

        app.listen(PORT, () => {
            console.log(`Listening from http://localhost:${PORT}`);
        });
        
    } catch (error) {
        console.log(`MongoDB Connection Failed`, error);
        
    }
}

startServer();