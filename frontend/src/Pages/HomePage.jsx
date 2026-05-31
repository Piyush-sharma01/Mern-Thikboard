import React, { useEffect, useState } from 'react';
import Navbar from '../component/Navbar';
import RateLimited from '../component/RateLimited';
import { Toaster, toast } from 'react-hot-toast';
import NoteCards from '../component/NoteCard';
import api from '../lib/axios';
import NotesNotFound from '../Component/NotesNotFound';


const HomePage = () => {
  const [israteLimited, setIsRateLimited] = useState(false);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await api.get("/notes");
        setNotes(res.data);
        setIsRateLimited(false);
      } catch (error) {
        console.error("Error fetching notes:", error);

        if (error.response?.status === 429) {
          setIsRateLimited(true);
        } else {
          toast.error("Failed to load notes");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchNotes();
  }, []);


  return (
    <div className='min-h-screen'>
      <Navbar />
      <Toaster />

      {israteLimited ? (
        <RateLimitedUI />
      ) : (
        <div className='max-w-7xl mx-auto p-4 mt-6'>
          {loading && (
            <div className="text-center text-primary py-10">
              Loading notes...
            </div>
          )}

          {notes.length === 0 && !israteLimited && <NotesNotFound/>}

          {notes.length > 0 && (
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
              {notes.map((note) => (
                <div key={note._id}>
                  <NoteCards key = {note._id} note={note} setNotes={setNotes}/>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default HomePage;