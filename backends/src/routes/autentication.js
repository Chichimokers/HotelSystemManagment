const {Router, request} = require('express');
const { check } = require('express-validator');
const { getlistUSers,
    a, 
     authautenticationcontroller,
      singupautenticationcontroller,
       getonlineusers,gerentenauth, 
       employauth,
       discconectUser} = require('../../controllers/auteticationcontrollers');
const { valiJWT } = require('../../middlewares/validar-JWT');
const { validation } = require('../../middlewares/validation');
const router = Router();
