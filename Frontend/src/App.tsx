import {  useState } from "react";
import MainHeader  from "./Components/Header";
import UpdatePage from "./Components/Sections/UpdateData";
import GetDataPage from "./Components/Sections/GetData";
import { Page } from "./Types";
import LoginPage from "./Components/Start";
import { Route, Routes, BrowserRouter } from "react-router-dom";

export default function App() {
  const [page, setPage] = useState<Page>("update");
  const [userEmail, setUserEmail] = useState("");



  return (
    <BrowserRouter basename="/">
      <div className="flex h-screen min-w-[1024px] flex-col overflow-hidden bg-[#f6f7f9] text-slate-900">
      {!userEmail ? (<MainHeader isLogin={false} />) : (<MainHeader isLogin={true} />)}
      <Routes>
        {!userEmail ? (<Route path="/" element={<h1>Must login first</h1>}/>) : (<Route path="/" element={<h1>Start Page</h1>}/>)}
        <Route path="/login" element={<LoginPage />}/>
        <Route path="/signup" element={<LoginPage />}/>
        <Route path="/getdata" element={<GetDataPage/>}/>
            
      </Routes>
      </div>
    </BrowserRouter>
  );
}
