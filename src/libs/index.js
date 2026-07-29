import axios from "axios";

export const URLS = axios.create({
  baseURL: "http://localhost:3500",
});

export const TokenS = sessionStorage.getItem("token");
export const Roles = sessionStorage.getItem("roles") || "Admin";

export const URLimg = "http://localhost:3500";

//HEADER JSON
export const HeaderJSON = {
  headers: {
    "Content-Type": "application/json",
    "Acess-Control-Allow-Origin": "*",
    Accept: "application/json",
    Authorization: `Bearer ${TokenS}`,
  },
};

//HEADER FORMDATA
export const HeaderFORM = {
  headers: {
    "Acess-Control-Allow-Origin": "*",
    Accept: "application/json",
    Authorization: `Bearer ${TokenS}`,
  },
};
