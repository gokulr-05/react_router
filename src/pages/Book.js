import { useParams , useLocation} from "react-router-dom"

function Book() {
  const location=useLocation();
  console.log( 'location=',location);
  const {id}=useParams();
  return (
    <div>
      <h1>Book {id}</h1>
    </div>
  );
}

export default Book;
