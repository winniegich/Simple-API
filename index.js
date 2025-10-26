const express = require('express');
const { PrismaClient } = require('@prisma/client');

const app = express();
const client = new PrismaClient();

app.use(express.json());

// users
app.get('/users', async (req, res) => {
 try{
   const users = await client.user.findMany();
   res.status(200).json(users);
 }catch(e){
    res.status(500),json({message: `Something went wrong`})
 }
}); 

app.post('/users', async (req, res) => {
    try{
        const {firstName, lastName, emailAddress} = req.body;
        const user = await client.user.create({
            data: {
                firstName,
                lastName,
                emailAddress
            }
        });
        res.status(201).json(user);
    }catch(e){
        res.status(500).json({message: `Something went wrong`});
    }
    });


app.get('/users/:id', async(req, res) => {
    try{
        const {id} = req.params;
        const user = await client.user.findFirst({
            where: {id}
        });
        if(!user){
            res.status(404).json({message: `User not found`});
            return
        }
        res.status(200).json(user);
    }catch(e){
        console.log(e);
        res.status(500).json({message: `Something went wrong`});
    }
});


app.delete('/users/:idOfTheUser', async(req, res) => {
    try{
        const {idOfTheUser} = req.params;
        await client.user.update({
            where:{
                id : idOfTheUser
            },
            data: {
                isDeleted: true
            }
        })
        res.status(200).json({message: `User deleted successfully`});
    }catch{
        res.status(500).json({message: `Something went wrong`});
    }
});


const PORT = 6000;
app.listen(PORT, () => {
  console.log(`Server is listening on port${PORT}`);
});