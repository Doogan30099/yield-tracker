//import the header component 
//import the outlet from react-router-dom
//create the TrimLayout component that includes the header and the outlet
import Header from './Header';
import { Outlet } from 'react-router-dom';
 

const trimLinks = {
   title: "Trim Department",
   links: [
     { path: "/", label: "Home" },
     { path: "/trim", label: "Trim Home" },
     { path: "/trim/harvests", label: "Harvests" },
     { path: "/trim/data", label: "Trim Data" },
     { path: "/trim/supplies", label: "Supplies" },
     { path: "/trim/TrimTrends", label: "Trends" },
   ],
 };


const TrimLayout = () => {
    return (
        <>
            <Header title={trimLinks.title} links={trimLinks.links} />
            <Outlet />
        </>
    );
};
export default TrimLayout;

