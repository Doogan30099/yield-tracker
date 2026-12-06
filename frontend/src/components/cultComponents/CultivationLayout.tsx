import Header from "../Header";
import { Outlet } from "react-router-dom";



const cultLinks = {
  title: "Cultivation Department",
  links: [
    { path: "/", label: "Home" },
    { path: "/cultivation", label: "Cultivation Home" },
    { path: "/cultivation/irrigation", label: "Irrigation" },
    { path: "/cultivation/ipmpage", label: "IPM" },
    { path: "/cultivation/propagation", label: "Propagation" },
    { path: "/cultivation/vegetative", label: "Vegetative" },
    { path: "/cultivation/bloom", label: "Bloom" },
    { path: "/cultivation/cultSuppliespage", label: "Supplies" },
    { path: "/cultivation/cultTrends", label: "Trends" },
  ],
};

const CultivationLayout = () => {
  return (
    <>
      <Header title={cultLinks.title} links={cultLinks.links} />
      <Outlet />
    </>
  );
};
export default CultivationLayout;
