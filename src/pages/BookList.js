import { Outlet, NavLink, useSearchParams } from "react-router-dom";

function BookList() {
  const [searchparams, setSearchParams] = useSearchParams();
  const category=searchparams.get("category");
  return (
    <>
      <div>
        <h1>BookList</h1>
        <p>Category: {category}</p>
        <nav>
          <ul>
            <li>
              <NavLink
                to="/books/1?dummy=yes"
                style={({ isActive }) => ({ color: isActive ? "red" : "blue" })}
              >
                Book 1
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/books/2"
                style={({ isActive }) => ({ color: isActive ? "red" : "blue" })}
              >
                Book 2
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/books/new"
                style={({ isActive }) => ({ color: isActive ? "red" : "blue" })}
              >
                New Book
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
      <Outlet />
    </>
  );
}

export default BookList;
