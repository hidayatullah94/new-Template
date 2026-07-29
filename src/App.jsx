import { useContext, useState } from "react";
import {
  ButtonBack,
  Buttons,
  Errors,
  Headers,
  Links,
  Loading,
  MobileSide,
  Navbars,
  NotFounds,
  SideBars,
  SideHeader,
  Tabs,
} from "./component/mayor";
import { Toaster } from "react-hot-toast";
import { Route, Routes } from "react-router-dom";
import { TogleConsum } from "./context/GlobalContext";
import { DashBoard } from "./pages/dashboard";
import { Signin } from "./pages/landing";

function App() {
  const [togle] = useContext(TogleConsum);
  const [isSide, setIsSide] = useState(false);
  return (
    <div className="min-h-screen bg-slate-50">
      {isSide ? (
        <>
          <div className="w-full ">
            <Toaster position="top-right" reverseOrder={false} />
            <MobileSide />
            {/* Static sidebar for desktop */}
            <SideBars />
            <div className={togle ? "lg:pl-14" : "lg:pl-72"}>
              <SideHeader />
              <main className="sm:py-8 py-4">
                <div className="px-3 sm:px-4 lg:px-6">
                  <Routes>
                    <Route path="" element={<DashBoard />} />
                    {/* <Route path="master" element={<Master />}>
                        <Route path="" element={<Divisi />} />
                      </Route> */}
                  </Routes>
                </div>
              </main>
            </div>
          </div>
        </>
      ) : (
        <>
      

      
          <Signin />
        </>
      )}
    </div>
  );
}

export default App;
