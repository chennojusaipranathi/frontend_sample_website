import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Admissions from "../pages/Admissions";
import About from "../pages/About";
import Enquiry from "../pages/Enquiry";
import HomePage from "../Home/HomePage";
import FacultyPage from "../pages/FacultyPage";
import Curriculum from "../pages/Curriculum";
import GetCourse from "../pages/getCourse";
import Login from "../pages/Login";

function Container() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">

      <Routes
        location={location}
        key={location.pathname}
      >

        <Route path="/" element={<HomePage />} />

        
        <Route path="/homepage" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/admissions" element={<Admissions />} />
        <Route path="/enquiry" element={<Enquiry />} />
        <Route path="/faculty" element={<FacultyPage />} />
        <Route path="/curriculum" element={<Curriculum />} />
        <Route path="/getCourse" element={<GetCourse />} />
        <Route path="/login" element={<Login />} />
       

      </Routes>

    </AnimatePresence>
  );
}

export default Container;