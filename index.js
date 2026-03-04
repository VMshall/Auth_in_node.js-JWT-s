const express = require('express');
const app = express();
const jwt = require('jsonwebtoken');
const JWT_SECRET = "anywordhere"
app.use(express.json());

const users = []; 
 

// function generateToken() {
//   let options = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i',
//     'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u',
//     'v', 'w', 'x', 'y', 'z', 'A', 'B', 'C', 'D', 'E', 'F', 'G',
//     'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S',
//     'T', 'U', 'V', 'W', 'X', 'Y', 'Z','0', '1', '2', '3', '4',
//     '5', '6', '7', '8', '9'];

//     let token = "";

//     for (let i=0; i<32; i++) {
//         const randomIndex = Math.floor(Math.random() * options.length);
//         token += options[randomIndex];
//     }
//     return token;
// }

app.post("/signup", function(req , res) {
    const username = req.body.username;
    const password = req.body.password;

    users.push({
        username : username,
        password : password
    });

    res.json({
        message: "you're signedup "
    });

});


app.post("/signin", function(req, res) {

    const username = req.body.username;
    const password = req.body.password;
    //concept of filter and maps
    // console.log(token)
    let founduser = null;

    for (let i=0; i < users.length; i++ ) {
        if (users[i].username == username && users[i].password == password){
            founduser = users [i];
        }
    }
    //method used below is same as the above one 
    // const founduser = users.find(function(u){
    //     if (u.username == username && u.password == password) {
    //         return true;
    //     } else {
    //         return false
    //     }
    // })

    if (founduser){
        // const token = generateToken();
        const token = jwt.sign({
            username: username
        }, JWT_SECRET);


        // founduser.token = token;
        res.json({
            token: token
        }) 
        console.log(token);
    } else {
            res.status(403).send({
                message: "Invalid username or password"
            })

    }
console.log(users)



})


app.get("/me", function(req, res) {

    const token = req.headers.token
    const decodedInformation = jwt.verify(token, JWT_SECRET);
    const username = decodedInformation.username 

    let foundusers = null;

    for (let i=0 ; i < users.length; i++) {
        if (users[i].token == token){
            foundusers = users[i]
        }
    }

    if (foundusers) {
        res.json({
            password: foundusers.password,
            username: foundusers.username
        })
    } else {
        res.json( {
            message: "invalid user"
        })
    }
})


app.listen(3000); 