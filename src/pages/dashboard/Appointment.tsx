import { useState } from "react";
import Breadcrumb from "./breacrumb"; 
import { Link } from "react-router-dom";
import Popup from "reactjs-popup";
import moment from "moment";

export default function Appointment() {
    const pathSegments = window.location.pathname.split('/');
    const type = pathSegments[3];
    console.log(type)
    return (
        <>
            <Breadcrumb
                items={[
                    { name: "Home", to: "/" },
                    { name: "Appointment", to: "/dashboard/appointment" },
                    { name: "Speciality", to: "/dashboard/appointment/speciality" }
                ]}
            />

            <div className="border border-gray-300 mb-4"></div>
            
        </>
    );
}
