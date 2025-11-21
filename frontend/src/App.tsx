import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../src/pages/Login";
import Signup from "../src/pages/Signup";
import Publications from "../src/pages/Publications";
import NewPublication from "../src/pages/NewPublication";
import EditPublication from "../src/pages/EditPublication";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="/publications" element={<Publications />} />
        <Route path="/publications/new" element={<NewPublication />} />
        <Route path="/publications/:id/edit" element={<EditPublication />} />
      </Routes>
    </BrowserRouter>
  );
}

