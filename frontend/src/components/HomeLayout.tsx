//home page layout will have its own header and outlet
//will have its own navigation links and title
//will show apps name Stolona
//will show some cannabis production photos from cultivation,trim,extract,mip.
import Header from "./Header";
import { Outlet } from "react-router-dom";

const homeLinks = {
  title: "Stolona",
  links: [
    { path: "/", label: "Home" },
    { path: "/cultivation", label: "Cultivation" },
    { path: "/trim", label: "Trim" },
    { path: "/extract", label: "Extract" },
    { path: "/mip", label: "MIP" },
    { path: "/maintenance", label: "Maintenance" },
    { path: "/trendsPage", label: "Trends" },
  ],
};

const HomeLayout = () => {
  return (
    <>
      <Header title={homeLinks.title} links={homeLinks.links} />

      <Outlet />
    </>
  );
};
export default HomeLayout;
