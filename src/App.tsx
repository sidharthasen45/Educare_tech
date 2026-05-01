import { BrowserRouter, Routes, Route } from "react-router";
import { MainLayout } from "./components/layout/MainLayout";
import { ScrollToTop } from "./components/layout/ScrollToTop";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import About from "./pages/About";
import Contact from "./pages/Contact";
import StudentSearch from "./pages/StudentSearch";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="courses" element={<Courses />} />
          <Route path="student-search" element={<StudentSearch />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
