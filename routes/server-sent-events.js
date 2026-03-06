const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');

    res.write("data: Hello\n\n");

    setTimeout(()=>{
        res.write("data: Good bye!!!\n\n");

        // we need to send the done event as an indicator so that client can close the event stream. Since as soon as the server end the connection via res.end(),
        // without sending the done event, the client will keep trying to connect again with the server to receive more events.
        res.write(`event: done\ndata: stream complete\n\n`);
        res.end();
    },4000);
});


module.exports = router;


/*
Code on client

event = new EventSource("http://localhost:3000/server-sent-events-stream");

event.onmessage = console.log;

event.addEventListener('done', (e) => {
    console.log('Stream ended:', e.data);
    event.close(); // Prevents auto-reconnect
});

*/