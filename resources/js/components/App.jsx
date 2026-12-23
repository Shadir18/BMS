import React, { useEffect, useState } from 'react';

export default function App() {
    const [status, setStatus] = useState('Ready');

    useEffect(() => {
        // window.axios is already available from ./bootstrap
        if (window.axios) {
            setStatus('Axios ready');
        }
    }, []);

    return (
        <div className="container py-4">
            <h1 className="h3">Laravel + React + Bootstrap</h1>
            <span className="badge text-bg-primary">{status}</span>
        </div>
    );
}
