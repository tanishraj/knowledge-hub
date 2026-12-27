import 'dotenv/config';
import app from "./src/app.js";
import checkDB from "./src/config/db.js";

const PORT = process.env.PORT || 3000;

async function startServer() {
    try{
        await checkDB();
        
        const server = app.listen(PORT, () => {
            console.log(`Server started on port ${PORT}`);
        })
        
        server.on("error", (err) => {
            console.error("Server failed to start", err);
            process.exit(1);
        })
    } catch (error) {
        console.log("Startup failed!", error);
        process.exit(1);
    }
}

await startServer();