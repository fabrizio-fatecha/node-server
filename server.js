const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/info', (req, res) => {
    const info = {
        ip: req.ip,
        ips: req.ips, 
        protocolo: req.protocol,
        hostname: req.hostname,
        metodo: req.method,
        path: req.path,
        headers: req.headers,
        query: req.query,

        socket: {
            remoteAddress: req.socket.remoteAddress,
            remotePort: req.socket.remotePort,
            localAddress: req.socket.localAddress,
            localPort: req.socket.localPort,
            bytesRead: req.socket.bytesRead
        },

        timestamp: new Date().toISOString(),
        
        secChUa: req.headers['sec-ch-ua'], 
        secChUaPlatform: req.headers['sec-ch-ua-platform'] 
    };

    console.log("------------------- NEW REQUEST DETECTED -------------------");
    console.log(JSON.stringify(info, null, 2));
    console.log("---------------------------------------------------------------");

    res.json({
        mensaje: "Captured!",
        digital_print: info
    });
});

app.listen(PORT, () => {
    console.log(`Server running on : http://localhost:${PORT}`);
    console.log(`Endpoint : http://localhost:${PORT}/info`);
});