import express from "express";
import { getAllNotes ,createNote, deleteNote , update ,getNoteById} from "../controllers/noteController.js";

const router = express.Router();

router.get("/",getAllNotes); 
router.get("/:id",getNoteById); 
router.post("/", createNote);
router.put("/:id", update);

router.delete("/:id", deleteNote);

export default router; // ✅ ES Module export