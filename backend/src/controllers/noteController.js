import Note from "../Model/Note.js" ;



export async function getAllNotes (req, res)  {
try {
  
  const notes= await Note.find().sort({createdAt:-1});
  res.status(200).send(notes);
} catch (error) {
  console.error("error for getAllNotes",error);
  res.status(500).json({message:"internal Server error"});
}

 
};
export async function createNote (req, res)  {
try {
    const {title,content} = req.body;
    const newNote = new Note({title,content});
 const savedNote = await newNote.save();
res.status(201).json(savedNote)
} catch (error) {
  console.error("error for createNotes",error);
  res.status(500).json({message:"internal Server error"});
}


  
};
 
export async function update (req, res)  {
 try {
    const {title,content}= req.body;
  const updateNotes=  await Note.findByIdAndUpdate(req.params.id,
    {title,content},{
    new:true
  });
  if(!updateNotes) return res.status(404).json({message:"note not found"});
    res.status(200).json(updateNotes);
} catch (error) {
    console.error("Error while update Note",error)
    res.status(500).json({message :"Internal server error"})
}
}

export  async function deleteNote(req, res)  {
try {
   const deleteNote= await Note.findByIdAndDelete(req.params.id);
if(!deleteNote) return res.status(404).json({ message: "post not found" })
  res.status(200).json(deleteNote);
} catch (error) {
  console.error("Error while update Note",error)
    res.status(500).json({message :"Internal server error"})
}  
};

export async function getNoteById (req,res){
  try {
    const getByid= await Note.findById(req.params.id,)
    if(!getByid)return res.status(404).json({message:"page not found"});
    res.status(200).send(getByid);
  } catch (error) {
    console.error("Error while update Note",error)
    res.status(500).json({message :"Internal server error"})
  }
  
}