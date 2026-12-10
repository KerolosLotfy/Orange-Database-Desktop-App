import { useState } from "react";
import { Route, Routes, BrowserRouter } from "react-router-dom";
import MainHeader from "./components/Header";
import Workspace from "./components/Workspace";
import DashboardPage from "./pages/Dashboard";
import GetDataPage from "./pages/GetData/index";
import UpdatePage from "./pages/UpdatePage";
import AccessPage from "./pages/AccessPage";
import NotFoundPage from "./pages/NotFoundPage";
// import ProfilePage from "./pages/ProfilePage";
import Profile from "./pages/ProfilePage copy";
import { getAccount } from "./Functions/account";
import type { DemoAccount } from "./Types";
import { MainContainer } from "./components/containers";

export default function App() {
  const [account, setAccount] = useState<DemoAccount | undefined>(() => getAccount());
  const isLogin = Boolean(account);

  return (
    <BrowserRouter basename="/">
      <MainContainer>
        <MainHeader isLogin={isLogin} userData={account} setAccount={setAccount} />
        <Routes>
          <Route path="/" element={<Workspace />}>
            <Route path="/dashboard" element={<DashboardPage />} />
          </Route>
          <Route path="getdata" element={<GetDataPage />} />
          <Route path="/updatedata" element={<UpdatePage />} />
          <Route path="/login" element={<AccessPage isLogin={isLogin} setAccount={setAccount} />} />
          <Route path="/signup" element={<AccessPage isLogin={isLogin} setAccount={setAccount} />} />
          <Route path="/profile" element={<Profile />} />


          <Route path="/*" element={<NotFoundPage />} />
        </Routes>
      </MainContainer>
    </BrowserRouter>
  );
}
