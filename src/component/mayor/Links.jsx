import React, { useContext, useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

import {
  ChevronDownIcon,
  ChartPieIcon,
  FolderPlusIcon,
  PresentationChartBarIcon,
} from "@heroicons/react/24/outline";
import { Roles } from "../../libs";
import { TogleConsum } from "../../context/GlobalContext";

export const Links = () => {
  const [togle] = useContext(TogleConsum);
  const location = useLocation();
  const [openMenu, setOpenMenu] = useState(null);

  const navigation = [
    {
      name: "Dashboard",
      href: "/",
      icon: ChartPieIcon,
      id: 1,
      initial: "DS",
      Role: ["Admin", "User"],
    },

    {
      name: "Master",
      href: "/master",
      icon: FolderPlusIcon,
      id: 2,
      initial: "MS",
      Role: ["Admin"],
      submenu: [
        { name: "User", href: "/master" },
        { name: "Cabang", href: "/master/cabang" },
        { name: "Divisi ", href: "/master/divisi" },
      ],
    },

    {
      name: "Reports ",
      href: "/report",
      icon: PresentationChartBarIcon,
      id: 3,
      initial: "RP",
      Role: ["Admin", "User"],
      submenu: [
        { name: "Traffic", href: "/report" },
        { name: "Revenue", href: "/report/revenue" },
        { name: "Summary", href: "/report-summary" },
      ],
    },
  ];

  const filteredNavigation = navigation.filter((item) =>
    item.Role.includes(Roles),
  );

  useEffect(() => {
    const activeParent = filteredNavigation.find((item) => {
      if (item.href === location.pathname) return true;

      return item.submenu?.some((sub) => sub.href === location.pathname);
    });

    if (activeParent?.submenu) {
      setOpenMenu(activeParent.id);
    }
  }, [location.pathname]);

  const isParentActive = (item) => {
    if (item.href === location.pathname) return true;

    return item.submenu?.some((sub) => sub.href === location.pathname);
  };

  const handleParentClick = (item) => {
    if (item.submenu) {
      setOpenMenu(openMenu === item.id ? null : item.id);
    }
  };
  return (
    <nav className="flex flex-1 flex-col">
      <ul role="list" className="flex flex-1 flex-col gap-y-7">
        <li>
          <ul role="list" className="-mx-2 space-y-1">
            {filteredNavigation.map((item) => {
              const active = isParentActive(item);
              const isOpen = openMenu === item.id;

              return (
                <li key={item.id}>
                  {item.submenu ? (
                    <button
                      type="button"
                      onClick={() => handleParentClick(item)}
                      className={
                        active
                          ? "group flex w-full items-center gap-x-3 rounded-md bg-sky-500 py-2 pl-2 pr-3 text-sm font-semibold text-sky-50"
                          : "group flex w-full items-center gap-x-3 rounded-md py-2 pl-2 pr-3 text-sm font-semibold text-slate-500 hover:bg-sky-400 hover:text-cyan-50"
                      }
                    >
                      <item.icon
                        className={
                          active
                            ? "h-6 w-6 text-sky-50"
                            : "h-6 w-6 text-slate-500 group-hover:text-cyan-50"
                        }
                      />

                      <span className={togle ? "hidden" : "flex-1 text-left"}>
                        {item.name}
                      </span>

                      <span className={togle ? "absolute" : "hidden"}>
                        {item.initial}
                      </span>

                      {!togle && (
                        <ChevronDownIcon
                          className={`h-4 w-4 transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      )}
                    </button>
                  ) : (
                    <NavLink
                      to={item.href}
                      className={
                        active
                          ? "group flex gap-x-3 rounded-md bg-sky-500 py-2 pl-2 pr-8 text-sm font-semibold text-sky-50"
                          : "group flex gap-x-3 rounded-md py-2 pl-2 pr-8 text-sm font-semibold text-slate-500 hover:bg-sky-400 hover:text-cyan-50"
                      }
                    >
                      <item.icon
                        className={
                          active
                            ? "h-6 w-6 text-sky-50"
                            : "h-6 w-6 text-slate-500 group-hover:text-cyan-50"
                        }
                      />

                      <span className={togle ? "hidden" : ""}>{item.name}</span>

                      <span className={togle ? "absolute" : "hidden"}>
                        {item.initial}
                      </span>
                    </NavLink>
                  )}

                  {item.submenu && isOpen && !togle && (
                    <ul className="mt-1 space-y-1 pl-9">
                      {item.submenu.map((sub) => (
                        <li key={sub.href}>
                          <NavLink
                            to={sub.href}
                            end
                            className={({ isActive }) =>
                              isActive
                                ? "block rounded-md bg-sky-100 px-3 py-2 text-sm  text-sky-600 text-start"
                                : "block rounded-md px-3 py-2 text-sm  text-slate-500 hover:bg-sky-50 hover:text-sky-600 text-start"
                            }
                          >
                            {sub.name}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </li>
      </ul>
    </nav>
  );
};
