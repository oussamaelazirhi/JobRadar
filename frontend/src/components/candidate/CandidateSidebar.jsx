import {
    LayoutDashboard,
    BriefcaseBusiness,
    FileText,
    Bell,
    User,
    BrainCircuit,
    Settings,
    LogOut
} from "lucide-react";

import { useNavigate } from "react-router-dom";

function CandidateSidebar({

    activePage,

    setActivePage

}) {

    const navigate = useNavigate();

    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("role");

        navigate("/");

    };

    const menu = [

        {
            icon: <LayoutDashboard size={20} />,
            title: "Dashboard",
            page: "dashboard"
        },

        {
            icon: <BriefcaseBusiness size={20} />,
            title: "Jobs",
            page: "jobs"
        },

        {
            icon: <FileText size={20} />,
            title: "Applications",
            page: "applications"
        },

        {
            icon: <BrainCircuit size={20} />,
            title: "AI Career Coach",
            page: "coach"
        },

        

        {
            icon: <User size={20} />,
            title: "Profile",
            page: "profile"
        },

        

    ];

    return (

        <div
            style={{
                width: "270px",
                height: "100vh",
                background: "#0F172A",
                color: "white",
                display: "flex",
                flexDirection: "column",
                position: "fixed",
                left: 0,
                top: 0,
                padding: "30px 20px",
                boxSizing: "border-box"
            }}
        >

            <h1
                style={{
                    fontSize: 26,
                    marginBottom: 45,
                    fontWeight: "bold",
                    color: "#60A5FA"
                }}
            >
                🤖 JobRadar AI
            </h1>

            {

                menu.map((item, index) => (

                    <div

                        key={index}

                        onClick={() => setActivePage(item.page)}

                        style={{

                            display: "flex",

                            alignItems: "center",

                            gap: 15,

                            padding: "15px",

                            borderRadius: 10,

                            cursor: "pointer",

                            marginBottom: 8,

                            transition: ".25s",

                            background:

                                activePage === item.page

                                    ? "#2563EB"

                                    : "transparent"

                        }}

                        onMouseEnter={(e) => {

                            if (activePage !== item.page)

                                e.currentTarget.style.background = "#1E293B";

                        }}

                        onMouseLeave={(e) => {

                            if (activePage !== item.page)

                                e.currentTarget.style.background = "transparent";

                        }}

                    >

                        {item.icon}

                        <span>

                            {item.title}

                        </span>

                    </div>

                ))

            }

            <div style={{ flex: 1 }} />

            <div

                onClick={logout}

                style={{

                    display: "flex",

                    alignItems: "center",

                    gap: 15,

                    padding: 15,

                    borderRadius: 10,

                    cursor: "pointer",

                    background: "#DC2626"

                }}

            >

                <LogOut size={20} />

                Logout

            </div>

        </div>

    );

}

export default CandidateSidebar;