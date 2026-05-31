import React, { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router';
import { ArrowLeftIcon, Target } from 'lucide-react';
import toast from 'react-hot-toast';

import api from '../lib/axios';
function CreatePage() {
  const [title, settitle] = useState("");
  const [content, setcontnent] = useState("");
  const [loading, setloading] = useState(false);
  const navigate = useNavigate();
  const handlesubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      toast.error("all fields are required")
      return;

    }
    setloading(true)
    try {
      await api.post("/notes", {
        title,
        content
      })
      toast.success("note create successfully")
      navigate("/")

    } catch (error) {
      console.log("error creating note", error);
      toast.error("Fail to create note")

    } finally {
      setloading(false)
    }

  }



  return (
    <div className='min-h-screen bg-base-200'>
      <div className='container mx-auto px-4 py-8'>
        <div className='max-w-2xl mx-auto'>
          <Link to={"/"} className="btn btn-ghost mb-6" >
            <ArrowLeftIcon className="size-5" />
            Back to Notes
          </Link>
          <div className='card bg-base-100'>
            <div className='card-body'>
              <h2 className='card-title text-2xl mb-4'> Create New Note</h2>
              <form onSubmit={handlesubmit}>
                <div className='form-control mb-4'>
                  <label className='label'>
                    <span className='label-text'>title</span>
                  </label>
                  <input type="text"
                    placeholder='note-title'
                    className='input input-bordered'
                    value={title}
                    onChange={(e) => settitle(e.target.value)} />
                </div>
                <div className='form-control mb-4'>
                  <label className='label'>
                    <span className='label-text'>Content</span>
                  </label>
                  <textarea
                    placeholder='Write a note here'
                    className='textarea textarea-bordered h-32'
                    value={content}
                    onChange={(e) => setcontnent(e.target.value)} />
                </div>

                <div className='card-actions justify-end'>
                  <button type='submit' className='btn btn-primary ' disabled={loading}>

                    {loading ? "Creating..." : "Create-Note"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default CreatePage
