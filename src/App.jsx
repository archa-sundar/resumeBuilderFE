import { Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import ResumeGenerator from "./pages/ResumeGenerator";
import MainPage from "./pages/MainPage";
import AllDownloads from "./pages/AllDownloads";
import SingleResume from "./pages/SingleResume";
import AllResumes from "./pages/AllResumes";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { ToastContainer } from "react-toastify";
import { Zoom } from "react-toastify";
import { useState ,Loading} from "react";



function App() {
  const[loading,setLoading] =useState(true)
  setTimeout(()=>{
    setLoading(false)
  },2000)
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={Loading?Loader:<Home />} />
        <Route path="/generator" element={<ResumeGenerator />} />
        <Route path="/form" element={<MainPage />} />
        <Route path="/downloads" element={<AllDownloads />} />
        <Route path="/:id/resume" element={<SingleResume />} />
        <Route path="/all" element={<AllResumes />} />
        <Route path="/resumes" element={<AllDownloads />} />
      </Routes>
      <Footer />

      <ToastContainer
position="top-center"
autoClose={5000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="light"
transition={Zoom}
/>
    </>
  );
}

export default App;