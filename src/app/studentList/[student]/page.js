import React from 'react';

export default function Student({ params }) {
    // ✅ unwrap FIRST
    const { student } = params;

    return (
        <div>
            <h1>This is a Student-List</h1>
            <h4>Name: {student}</h4>
        </div>
    );
}
