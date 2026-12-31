import 'dotenv/config';
import {app} from "./src/app.js";
import {checkDB} from "./src/config/db.js";

const port = process.env.PORT || 3000;

async function startServer(){
    try{
        await checkDB();
        
        app.listen(port, () => {
            console.log(`Listening on port ${port}`);
        })
    } catch (error){
        console.error(error);
        process.exit(1);
    }
}

await startServer();


