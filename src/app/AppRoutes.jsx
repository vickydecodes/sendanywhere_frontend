import { Route, Routes } from "react-router-dom";
import Main from "../pages/Main/Main";
import Receive from "../pages/Receive/Receive";
import NotFound from "../pages/components/NotFound/NotFound";
import { ApiProvider } from "../context/ApiContext";
import Send from "../pages/Send/Send";
import Auth from "../pages/Auth/Auth";
import MyShares from "../pages/Shares/Shares";
import Landing from "../pages/Landing/Landing";

export default function AppRoutes() {
  return (
    <ApiProvider>
      <Routes>
        <Route path='/receive' element={<Receive/>}/>
        <Route path='/send' element={<Send/>}/>
        <Route path='/app' element={<Main/>}/>
        <Route path="/login" element={<Auth />} />
        <Route path='/shares' element={<MyShares/>}/>
        <Route path='/' element={<Landing/>}/>
        <Route path='*' element={<NotFound/>}/>
      </Routes>
    </ApiProvider>
  );
}
