# Optional browser, TLS and forwarded-header drill

Use only your own loopback server and made-up data. You need Python 3.14 or later, a browser with developer tools and, for TLS, OpenSSL on PATH. This track is separate from the offline regression suite.

From the extracted kit run `python browser_drill.py` and open `http://127.0.0.1:8766/`. If either port is occupied, run `python browser_drill.py --api-port 8865 --page-port 8866` and use the printed page URL. Click **Try denied**, **Try allowed** and **Try wrong origin**. The status text shows whether the page could read the response. In browser developer tools, compare the HTTP responses and headers in Network with what the page reports. The equivalent optional console calls are:

```javascript
fetch('http://127.0.0.1:8765/denied').then(r => r.json()).then(console.log).catch(console.error)
fetch('http://127.0.0.1:8765/allowed').then(r => r.json()).then(console.log).catch(console.error)
fetch('http://127.0.0.1:8765/wrong-origin').then(r => r.json()).then(console.log).catch(console.error)
```

Expect `/denied` and `/wrong-origin` to appear as HTTP 200 requests in Network, while the script cannot read them. Expect `/allowed` to return `{ok:true}` to the script. Record the page origin, the response headers, the browser and its version, and the console results. Direct navigation or a PowerShell HTTP client does not exercise browser CORS enforcement. CORS is not authentication or CSRF protection. Stop the server with Ctrl+C.

Current verification (2026-09-30): the in-app browser clicked the page buttons against this loopback fixture. **Allowed** showed a readable HTTP 200 with `ok=true`. **Denied** and **wrong origin** showed a blocked `TypeError`. This verifies browser script access for these three local cases. The TLS, forwarded-proxy trust and Kubernetes drills were not run in that check.

For TLS, create a throwaway certificate for `localhost` with an installed OpenSSL that supports `-addext`:

```powershell
openssl req -x509 -newkey rsa:2048 -nodes -keyout localhost-key.pem -out localhost-cert.pem -days 1 -subj '/CN=localhost' -addext 'subjectAltName=DNS:localhost'
python -c "import http.server,ssl; H=type('H',(http.server.BaseHTTPRequestHandler,),{'do_GET':lambda s:(s.send_response(200),s.end_headers(),s.wfile.write(b'local TLS drill'))});s=http.server.HTTPServer(('127.0.0.1',8767),H);c=ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER);c.load_cert_chain('localhost-cert.pem','localhost-key.pem');s.socket=c.wrap_socket(s.socket,server_side=True);s.serve_forever()"
```

The handler returns fixed text and does not serve the private-key file. Visit `https://localhost:8767/` and inspect the certificate warning. A matching hostname does not make a self-signed signer trusted. `curl.exe -k https://localhost:8767/` only shows the transport with certificate checks turned off. It does not establish trusted HTTPS. Stop the server and remove the two generated PEM files. Never install this throwaway certificate as a trusted root.

For forwarded-header trust, send `curl.exe -H "X-Forwarded-Proto: https" http://127.0.0.1:8765/allowed` while `browser_drill.py` runs. Compare the header the client controls with the actual HTTP URL. A real proxy setup should accept forwarding headers only from a configured, trusted proxy that overwrites incoming values. Record a request through the proxy and a direct spoofed request before you make any claim about proxy trust. This local request only shows the spoofed input.

Sources: [MDN CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS), [Python SSL](https://docs.python.org/3/library/ssl.html), [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html).
