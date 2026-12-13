import { Route, Routes } from "react-router-dom";
import "./App.css";
import './css/cultivationStyles.css';
import HarvestsPage from "./pages/Trim/HarvestsPage";
import HomePage from "./pages/HomePage";
import TrimData from "./pages/Trim/TrimData";
import TrimSupplies from "./pages/Trim/TrimSupplies";
import TrendsPage from "./pages/TrendsPage";
import TrimLayout from "./components/trimComponents/TrimLayout";
import HomeLayout from "./components/HomeLayout";
import TrimHome from "./pages/Trim/TrimHome";
import TrimTrendsPage from "./pages/Trim/TrimTrendsPage";
import Bloom from "./pages/cultivation/Bloom";
import CultSuppliesPage from "./pages/cultivation/CultSuppliesPage";
import CultTrends from "./pages/cultivation/CultTrends";
import CultivationLayout from "./components/cultComponents/CultivationLayout";
import CultHome from "./pages/cultivation/CultHome";
import Irrigation from "./pages/cultivation/Irrigation";
import IPM from "./pages/cultivation/IPMPage";
import Propagation from "./pages/cultivation/Propagation";
import Vegetative from "./pages/cultivation/Vegetative";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeLayout />}>
        <Route index element={<HomePage />} />
        <Route path="trendsPage" element={<TrendsPage />} />
      </Route>
      <Route path="/trim" element={<TrimLayout />}>
        <Route index element={<TrimHome />} />
        <Route path="trimTrends" element={<TrimTrendsPage />} />
        <Route path="harvests" element={<HarvestsPage />} />
        <Route path="data" element={<TrimData />} />
        <Route path="supplies" element={<TrimSupplies />} />
      </Route>
      <Route path="/cultivation" element={<CultivationLayout />}>
        <Route index element={<CultHome />} />
        <Route path="irrigation" element={<Irrigation />} />
        <Route path="ipmpage" element={<IPM />} />
        <Route path="propagation" element={<Propagation />} />
        <Route path="vegetative" element={<Vegetative />} />  
        <Route path="bloom" element={<Bloom />} />
        <Route path="cultsuppliespage" element={<CultSuppliesPage />} />
        <Route path="culttrends" element={<CultTrends />} />
      </Route>
    </Routes>
  );
}
