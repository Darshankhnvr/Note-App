import express from 'express'
import { getNotes, deleteNote, createNote, updateNote } from '../controllers/noteControllers.js'

const router = express.Router()

router.route('/')
    .get(getNotes)
    .post(createNote)


router.route('/:id')
    .delete(deleteNote)
    .put(updateNote)

export default router;