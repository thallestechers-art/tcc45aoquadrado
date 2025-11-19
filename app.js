const express = require('express');
const app = express();
const port = 8081

const router = require('./router.js')

app.get('/', router.homeRouter);
app.get('/user', router.userRouter);
app.get('/car', router.carRouter);

app.listen(port, () => {
    console.log('sever rodando em Http:localhost:8081');
    console.log('rotas prontas');
    console.log(' - home');
    console.log(' - /user');
    console.log(' - /car');
})