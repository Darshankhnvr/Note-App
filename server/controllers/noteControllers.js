import Note from "../models/Note.js";

export const getNotes = async (req, res) => {
    try {
        const notes = await Note.find().sort({ createdAt: -1 });
        res.status(200).json(notes)
    } catch (err) {
        return res.status(500).json({ message: "Failed to fetch notes" })
    }
}

export const createNote = async (req, res) => {
    const { title, content } = req.body;

    if (!title || !content) {
        return res.status(400).json({ message: "All fields are required" })
    }

    try {
        const newNote = new Note({ title, content });
        await newNote.save();
        res.status(201).json(newNote)
    } catch (error) {
        return res.status(500).json({ message: "Failed to create note" })
    }
}

export const deleteNote = async (req, res) =>{
    const {id} = req.params
    if(!id){
        return res.status(400).json({message: "Note id is required"})
    }

    try{
        const note = await Note.findById(id)
        if(!note){
            return res.status(404).json({message: "Note not found"})
        }
        await Note.findByIdAndDelete(id)
        res.status(200).json({message: "Note deleted successfully"})
    } catch(err){
        return res.status(500).json({message: "Note can not be deleted", error: err.message})
    }
}


export const updateNote = async (req, res) => {
    const {id} = req.params
    const {title, content} = req.body;

    if(!id){
        return res.status(400).json({message: "Note id is required"})
    }

    if(!title || !content){
        return res.status(400).json({message: "All fileds are required"})
    }

    try {
        const updatedNote = await Note.findByIdAndUpdate(
            id,
            {title, content},
            {new: true, runValidators: true}
        )

        if(!updatedNote){
            return res.status(404).json({message: "Note not found"})
        }

        res.status(200).json(updatedNote)
    } catch (error) {
        return res.status(500).json({message: "Failed to update note", error: error.message})
    }
}