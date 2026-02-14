import Link from "next/link";
import React from "react";

const login = () => {
    return (
        <div className="login" style={{marginTop: "50px"}}>
            <h1>This is login</h1>
            <Link href="/">Go to Home-Page</Link>
        </div>
    );
}

export default login;