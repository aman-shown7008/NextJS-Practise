'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import './login.css';

const layout = ({ children }) => {
    const router = useRouter();
    const pathName = usePathname();
    console.log(pathName);
    return (
        <div className="layout">
            {
                pathName !== "/login/loginStud" ?
                    <ul>
                        <li>
                            <h2>Navbar</h2>
                        </li>
                        <li>
                            <Link href="/login">Login Main</Link>
                        </li>
                        <li>
                            <Link href="/login/loginStud">Login Student</Link>
                        </li>
                        <li>
                            <Link href="/about/aboutClg">About Clg</Link>
                        </li>
                        <li>
                            <Link href="/about/aboutTeach">About Teach</Link>
                        </li>
                    </ul> : <button onClick={() => router.push("/login")}>Go to Login-page</button>
            }
            {children}
        </div>
    )
}

export default layout;