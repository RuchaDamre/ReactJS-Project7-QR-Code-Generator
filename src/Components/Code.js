import React from "react";
import './code.css';
import QRCode from "react-qr-code";

function Code() {
    const [input, setInput] = React.useState('');
    const [qr, setQR] = React.useState('');

    function handleSubmit(e) {
        e.preventDefault();
        setQR(input);
        setInput('');
    }

    return (
        <main>
            <h2>QR Code Generator</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" id="name" placeholder="Enter your name here" required value={input} onChange={(e) => setInput(e.target.value)} />
                <button disabled={input === ''}>Generate</button>
            </form>
            {qr !== '' && <p> Hi {qr}, here is your QR Code..</p>}
            {qr !== '' && <QRCode value={qr} size={200} className="qrcode" />}
        </main>
    )
}

export default Code;