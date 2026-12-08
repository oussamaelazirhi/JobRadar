import {
    LayoutDashboard,
    Briefcase,
    Users,
    PlusCircle,
    LogOut,
    Building2
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import "../../styles/hrSidebar.css";

function HrSidebar() {

    const navigate = useNavigate();

    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("role");

        navigate("/");

    };

    return (

        <div className="hr-sidebar">

            <div>

                <div className="logo">

                    <Building2 size={34} />

                    <div>

                        <h2>JobRadar</h2>

                        <span>HR Portal</span>

                    </div>

                </div>

                <div className="menu">

                    <button className="menu-item active">

                        <LayoutDashboard size={20} />

                        Dashboard

                    </button>

                    <button className="menu-item">

                        <Briefcase size={20} />

                        My Jobs

                    </button>

                    <button className="menu-item">

                        <PlusCircle size={20} />

                        Publish Job

                    </button>

                    <button className="menu-item">

                        <Users size={20} />

                        Candidates

                    </button>

                </div>

            </div>

            <button
                className="logout-btn"
                onClick={logout}
            >

                <LogOut size={20} />

                Logout

            </button>

        </div>

    );

}

export default HrSidebar;