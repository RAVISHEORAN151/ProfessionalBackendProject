import "dotenv/config" // must be first, app.js reads env values on import
import dotenv from "dotenv"
import connectDB from "./db/index.js";
import {app} from "./app.js";

dotenv.config({
    path: './.env'
})

app.on("error", (error) => {
    console.error("Express server error:", error);
    process.exit(1);
})


connectDB()
.then(() => {

    app.on("error", (error) => {
    console.error("Express server error:", error);
    process.exit(1);
    })

    app.listen(process.env.PORT || 8000, () => {
        console.log(` Server is running at port : ${process.env.PORT}`);
    });
    
})

.catch((err) => {
    console.log("MONGO db connection failed !!! ", err)
})





// import express from "express"
// const app = express()

// ;( async () => {
//     try {
//         await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
//         app.on("error", (error) => {
//             console.log("ERROR: ", error);
//             throw error
//         })

//         app.listen(process.env.PORT, ()=> {
//             console.log(`App is listening on port ${process.env.PORT}`);

//         })
        
//     } catch (error) {
//         console.error("ERROR: ", error)
//         throw err
        
//     }

// })()