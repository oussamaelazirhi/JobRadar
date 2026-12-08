import { Bell, Search } from "lucide-react";

function CandidateHeader({ user }) {

    return (

        <div
            style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 35
            }}
        >

            {/* LEFT */}

            <div>

                <h1
                    style={{
                        margin:0,
                        color:"#0F172A",
                        fontSize:32
                    }}
                >

                    Bonjour {user?.first_name} 👋

                </h1>

                <p
                    style={{
                        color:"#64748B",
                        marginTop:8,
                        fontSize:18
                    }}
                >

                    {user?.profile_title || "Complete your profile"}

                </p>

            </div>

            {/* RIGHT */}

            <div
                style={{
                    display:"flex",
                    alignItems:"center",
                    gap:20
                }}
            >

                {/* SEARCH */}

                {/* <div
                    style={{
                        display:"flex",
                        alignItems:"center",
                        background:"white",
                        padding:"12px 18px",
                        borderRadius:15,
                        width:320,
                        boxShadow:"0 3px 12px rgba(0,0,0,.05)"
                    }}
                >

                    <Search
                        size={18}
                        color="#64748B"
                    />

                    <input

                        placeholder="Search jobs..."

                        style={{

                            border:"none",

                            outline:"none",

                            marginLeft:10,

                            width:"100%",

                            fontSize:15

                        }}

                    />

                </div> */}

                {/* NOTIFICATION */}

                <div

                    style={{

                        width:48,

                        height:48,

                        borderRadius:"50%",

                        background:"white",

                        display:"flex",

                        justifyContent:"center",

                        alignItems:"center",

                        boxShadow:"0 3px 12px rgba(0,0,0,.05)",

                        cursor:"pointer"

                    }}

                >

                    <Bell/>

                </div>

                {/* AVATAR */}

                <div

                    style={{

                        width:52,

                        height:52,

                        borderRadius:"50%",

                        background:"#2563EB",

                        color:"white",

                        display:"flex",

                        justifyContent:"center",

                        alignItems:"center",

                        fontWeight:"bold",

                        fontSize:20

                    }}

                >

                    {

                        user?.first_name

                        ?

                        user.first_name.charAt(0).toUpperCase()

                        :

                        "U"

                    }

                </div>

            </div>

        </div>

    );

}

export default CandidateHeader;