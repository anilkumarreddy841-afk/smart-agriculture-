const http = require('http');
const WebSocket = require('ws');

// Get list of targets from Chrome DevTools
http.get('http://localhost:9222/json', (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
        try {
            const targets = JSON.parse(data);
            const pageTarget = targets.find(t => t.type === 'page' && t.url.includes('localhost:3002'));
            if (!pageTarget) {
                console.log('No page target found. Available targets:');
                console.log(targets.map(t => t.url).join('\n'));
                return;
            }
            console.log('Found target:', pageTarget.url);
            const wsUrl = pageTarget.webSocketDebuggerUrl;
            console.log('WebSocket URL:', wsUrl);

            const ws = new WebSocket(wsUrl);
            ws.on('open', () => {
                // Enable Runtime domain to get console messages
                ws.send(JSON.stringify({ id: 1, method: 'Runtime.enable' }));
                ws.send(JSON.stringify({ id: 2, method: 'Page.enable' }));

                // Navigate to the page to trigger any errors
                ws.send(JSON.stringify({ id: 3, method: 'Page.navigate', params: { url: 'http://localhost:3002/' } }));
            });

            ws.on('message', (msg) => {
                const data = JSON.parse(msg);
                if (data.method === 'Runtime.consoleAPICalled') {
                    console.log('CONSOLE:', data.params.args.map(a => a.value || a.description).join(' '));
                }
                if (data.method === 'Runtime.exceptionThrown') {
                    console.log('EXCEPTION:', JSON.stringify(data.params.exceptionDetails, null, 2));
                }
                if (data.method === 'Page.frameStoppedLoading') {
                    console.log('Page loaded. Waiting for errors...');
                    // Wait a bit then close
                    setTimeout(() => {
                        ws.close();
                        process.exit(0);
                    }, 3000);
                }
            });

            ws.on('error', (err) => {
                console.error('WebSocket error:', err.message);
                process.exit(1);
            });
        } catch (e) {
            console.error('Parse error:', e.message);
            console.log('Raw data:', data.substring(0, 500));
        }
    });
}).on('error', e => {
    console.error('HTTP error:', e.message);
    process.exit(1);
});
