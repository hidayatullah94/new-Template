import React, { useEffect, useState } from "react";
import {
  UserIcon,
  HomeIcon,
  BanknotesIcon,
  FingerPrintIcon,
  PlusIcon,
} from "@heroicons/react/24/outline";
import { NavLink } from "react-router-dom";

export const Navbars = () => {
  const nav = Number(sessionStorage.getItem("nav")) || 1;
  const [aktif, setAktif] = useState(Number.isInteger(nav) ? nav : 1);
  useEffect(() => {
    // sessionStorage.setItem("nav", String(aktif));
  }, [aktif]);
  return (
    <div className="w-full h-44">
      <div className="block fixed inset-x-0 bottom-0 z-10   max-w-4xl mx-auto">
        {/* tombol tengah */}
        <NavLink
          className="absolute left-1/2 -translate-x-1/2 -top-1 z-20"
          onClick={() => setAktif(4)}
          to={"/usr/presensi"}
        >
          <button className="w-18 h-18 rounded-full bg-sky-700  shadow-2xl flex items-center justify-center">
            <FingerPrintIcon className="w-12 h-12 text-white" />
          </button>
        </NavLink>

        {/* navbar */}
        <div className="relative h-22 ">
          <svg
            viewBox="0 0 430 88"
            className="absolute inset-0 w-full h-full drop-shadow-[0_-2px_10px_rgba(0,0,0,0.08)]"
            preserveAspectRatio="none"
          >
            <path
              d="
                M0,18
                H138
                C155,18 165,20 176,31
                C190,45 198,56 215,56
                C232,56 240,45 254,31
                C265,20 275,18 292,18
                H430
                V88
                H0
                Z
                "
              fill="white"
            />
          </svg>

          <div className="relative z-10 grid grid-cols-5 h-full items-end px-4 pb-3 ">
            {/* Beranda */}
            <NavLink
              className={
                aktif === 1
                  ? "flex flex-col items-center justify-center gap-1 text-sky-700 font-bold"
                  : "flex flex-col items-center justify-center gap-1"
              }
              onClick={() => setAktif(1)}
              to={"/usr"}
            >
              <HomeIcon className="w-6 h-6 " />
              <span className="text-[13px]  ">Home</span>
            </NavLink>

            {/* Slip */}
            <NavLink
              className={
                aktif === 2
                  ? "flex flex-col items-center justify-center gap-1 text-sky-700 font-bold"
                  : "flex flex-col items-center justify-center gap-1"
              }
              onClick={() => setAktif(2)}
              to={"/usr/slip"}
            >
              <BanknotesIcon className="w-6 h-6 " />
              <span className="text-[13px]  ">Slip</span>
            </NavLink>

            <div />

            <NavLink
              className={
                aktif === 3
                  ? "flex flex-col items-center justify-center gap-1 text-sky-700 font-bold"
                  : "flex flex-col items-center justify-center gap-1"
              }
              onClick={() => setAktif(3)}
              to={"/usr/creat"}
            >
              <PlusIcon className="w-6 h-6 " />
              <span className="text-[13px] ">Pengajuan</span>
            </NavLink>

            {/* Profil */}
            <NavLink
              className={
                aktif === 5
                  ? "flex flex-col items-center justify-center gap-1 text-sky-700 font-bold"
                  : "flex flex-col items-center justify-center gap-1"
              }
              to={"/usr/profil"}
              onClick={() => setAktif(5)}
            >
              <UserIcon className="w-6 h-6 " />
              <span className="text-[13px] ">Profil</span>
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
};
