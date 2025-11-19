const express = require('express')
const router = express.Router()

exports.homeRouter = async (req, res) => {
    res.send("HOME")
}

exports.userRouter = async (req, res) => {
    res.send("USER")
}

exports.carRouter = async (req,res) => {
    res.send("CAR")
}