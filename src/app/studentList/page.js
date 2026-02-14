import React from 'react';
import Link from 'next/link';

const studentList = () => {
    return (
        <div>
            <h1>This is a Student-List</h1>
            <ul>
                <li>
                    <Link href="/studentList/anil">Anil</Link>
                </li>
                <li>
                    <Link href="/studentList/sam">Sam</Link>
                </li>
                <li>
                    <Link href="/studentList/bruce">Bruce</Link>
                </li>
                <li>
                    <Link href="/studentList/makaram">Makaram</Link>
                </li>
            </ul>
        </div>
    )
}

export default studentList;
