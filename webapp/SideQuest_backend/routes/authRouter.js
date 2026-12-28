import express from "express";
import { authController } from "../controllers/authController.js"

// lets us have separate routes for this domain
export const authRouter = express.Router();

/* Used for login and for token verification each time we load a page */
authRouter.post("/auth/verify", async (req, res) => {
    let username = req.body.username;
    let password = req.body.password;

    let isAuthenticated = await authController.checkCredentials(username, password);

    if(isAuthenticated){
        let tkn = authController.createToken(username); // create session token
        res.json(tkn); // return session token to client
    } else {
        res.status(401); // wrong credentials, client is NOT authorized
        let errorMessage = {error: "Credentials are incorrect, try again."};
        res.json(errorMessage);
    }
});

/* Used for signup */
authRouter.post("/auth/signup", async (req, res, next) => {
    authController.saveUser(req, res).then((user) =>{
        res.json(user);
    }).catch((err) => {
        next({status: 500, message: "Server had an error trying to save the user."}) // in case of back-end error
    })
});