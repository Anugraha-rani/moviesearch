import React from 'react'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
function Home() {
  const [title, setTitle] = useState("");
  const navigate = useNavigate();

  const searchMovie = () => {
    navigate(`/movie?title=${title}`);
  };

  return (
    <div className='d-flex flex-column align-items-center justify-content-center bg-dark text-light' style={{height:'100vh'}}>
      <h1 className='fs-1 fw-2'> Movie Search App</h1>
<div className='d-flex mt-5'>
      <input className='form-control' type="text" placeholder="Enter movie name" value={title} onChange={(e) => setTitle(e.target.value)}
      />

      <button className='btn btn-danger ms-3' onClick={searchMovie} style={{marginLeft:"10px"}}>
        Search
        </button>
        </div>
    </div>
  );
}

export default Home