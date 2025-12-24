import express from 'express';
import {create, deleteUser, getAll, getOne, update} from '../controller/user.js';

const router = express.Router();
router.use(express.json());

router.post('/create', create);
router.get('/getall', getAll);
router.get('/getone/:id', getOne);
router.put('/update/:id', update);
router.delete('/delete/:id', deleteUser);

export default router;