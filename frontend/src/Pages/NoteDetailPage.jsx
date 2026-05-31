import { ArrowLeftIcon, LoaderIcon, Trash2Icon, TrashIcon } from 'lucide-react';
import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast';
import { Link, useNavigate, useParams } from 'react-router';
import api from '../lib/axios';

const NoteDetailPage = () => {
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams();
  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await api.get(`/notes/${id}`)
        setNote(res.data)
      } catch (error) {
        console.log("Error in fetching note")
        toast.error("Failed to fetch note")
      }
      finally {
        setLoading(false)
      }
    }
    fetchNote()
  }, [id])

  const handleDelete = async () => {
  

  if (!window.confirm("are you sure you want to delete this note")) return;

  try {
    await api.delete(`/notes/${id}`);
    
    toast.success("Note Delete Successfully");
    navigate("/");
  } catch (error) {
    console.log("error in delete", error);
    toast.error("failed to delete note");
  }
};
 const handleSave = async () => {
  if (!note?.title?.trim() || !note?.content?.trim()) {
    toast.error("Please add title and content");
    return;
  }

  setSaving(true);

  try {
    const res = await api.put(`/notes/${id}`, {
      title: note.title,
      content: note.content,
    });

    setNote(res.data);

    toast.success("Note updated successfully");
    navigate("/");
  } catch (error) {
    console.log("Error updating note", error);
    toast.error("Failed to update note");
  } finally {
    setSaving(false);
  }
};
  if (loading) {
    return (
      <div className='min-h-screen bg-base-200 flex items-center justify-center'>
        <LoaderIcon className='animate-spin size-10'></LoaderIcon>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-20 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <Link to="/" className="btn btn-ghost">
              <ArrowLeftIcon className="h-5 w-5" />
              Back To Note{" "}
            </Link>
            <button
              onClick={handleDelete}
              className="btn btn-error btn-outline"
            >
              <Trash2Icon className="h-5 w-5"></Trash2Icon>
              Delete note
            </button>
          </div>
          <div className="card bg-base-100">
            <div className="card-body">
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Title</span>
                </label>
                <input
                  type="text"
                  placeholder="Note title"
                  className="input input-bordered"
                  value={note.title}
                  onChange={(e) => setNote({ ...note, title: e.target.value })}
                />
              </div>
               <div className='form-control mb-4'>
                  <label className='label'>
                    <span className='label-text'>Content</span>
                  </label>
                  <textarea
                    placeholder='Write a note here'
                    className='textarea textarea-bordered h-32'
                    value={note.content}
                    onChange={(e) => setNote({ ...note, content:e.target.value})} />
                </div>
<div className='card-actions justify-end'>
<button className='btn btn-primary' disabled={saving} onClick={handleSave}>

  {saving? "saving...":"saveing change"}
</button>
</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


export default NoteDetailPage;