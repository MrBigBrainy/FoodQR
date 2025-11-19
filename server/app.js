import express from "express"
import dotenv from "dotenv";

dotenv.config();

app = express();

app.use(express.json());


app.listen(3000, () => {
    console.log("SERVER IS STARTING AT PORT 3000")
})


