import express from 'express';
import bodyParser from 'body-parser';
import user from './routes/user.js';
import dotenv from 'dotenv';
dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;
app.use(bodyParser.urlencoded());
app.use(bodyParser.json());
app.use("/api/auth/", user);
app.listen(3000, () => {
    console.log(`Listening to server at ${PORT}`);
});
//# sourceMappingURL=index.js.map