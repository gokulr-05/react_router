import logo from "./logo.svg";
import "./App.css";
import { Routes, Route, Link, NavLink, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import BookList from "./pages/BookList";
import Book from "./pages/Book";
import NotFound from "./pages/NotFound";
import NewBook from "./pages/NewBook";
import About from "./pages/About";
import ProtectedRoute from "./pages/ProtectedRoute";

function App() {
  return (
    <>
      <nav>
        <ul>
          <li>
            <NavLink
              to="/"
              style={({ isActive }) => ({ color: isActive ? "red" : "blue" })}
              element={<Home />}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/books?category=darkhumor"
              style={({ isActive }) => ({ color: isActive ? "red" : "blue" })}
              element={<BookList />}
            >
              Books
            </NavLink>
          </li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<BookList />}>
          <Route path=":id" element={<Book />} />
          <Route
            path="new"
            element={
              <ProtectedRoute>
                <NewBook />
              </ProtectedRoute>
            }
          />
        </Route>
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}

export default App;
