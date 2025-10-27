import {useEffect} from "react";
import { useNavigate } from "react-router-dom"

function NewBook() {
  const navigate=useNavigate();

  useEffect(()=>{ 
    setTimeout(()=>{
      navigate("/");
    },2000);
  },[]);

  return (
    <div>
      <h1>New Book</h1>
    </div>
  );
}

export default NewBook;
