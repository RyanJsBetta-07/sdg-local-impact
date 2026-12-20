# NETWORK.md: How my site loads

**Live site:** https://ryanjsbetta-07.github.io/sdg-local-impact/
All screenshots were taken in Chrome DevTools on my live GitHub Pages site.

## 1. Anatomy of my page URL

`https://ryanjsbetta-07.github.io/sdg-local-impact/`

| Part | Value | Meaning |
|---|---|---|
| Scheme | `https` | The protocol. It encrypts the connection, so nobody on the network can read or change the page on its way to me. |
| Host | `ryanjsbetta-07.github.io` | The server's name. DNS turns this name into an IP address. |
| Path | `/sdg-local-impact/` | Which resource on that host to fetch. Here it is my repository's folder, and the server sends its `index.html`. |

## 2. The two requests

| Request | Method | Status code |
|---|---|---|
| Page (`sdg-local-impact/`) | GET | 200 OK |
| `data.json` | GET | 200 OK |

GET means my browser asked the server to send me a file. 200 OK means the server found it and sent it successfully. The page was requested when I opened the address, and `data.json` was requested by my JavaScript using `fetch()`.

![Page request](network-headers.png)
![data.json request](network-data.png)

## 3. Three response headers

| Header | Value I saw | What it means |
|---|---|---|
| `Date` | Sun, 20 Dec 2026 11:54:44 GMT | The time the server sent this response. |
| `ETag` | W/"6b27c0d8-1583" | A version tag for the file. On a later request, the browser can send it back, and the server can reply "not changed" instead of sending the file again. |
| `Expires` | Sun, 20 Dec 2026 12:04:44 GMT | The time until which the browser may reuse its saved copy without asking again. It is 10 minutes after `Date`. |

![Response headers](network-headers-response.png)

## 4. The second load

On the second load (with "Disable cache" turned off) the status was **304 Not Modified** and the size was about **0.1 kB**.

My browser asked the server whether the file had changed, sending the `ETag` it had saved. The server answered 304, meaning "no change, use your saved copy". Only the tiny reply travelled instead of the whole file, which saves data and loading time.

![Second load](network-second-load.png)

## 5. DNS result

Command: `nslookup ryanjsbetta-07.github.io`

```
Non-authoritative answer:
Name:    ryanjsbetta-07.github.io
Addresses:  2606:50c0:8000::153
            2606:50c0:8003::153
            2606:50c0:8002::153
            2606:50c0:8001::153
            185.199.110.153
            185.199.111.153
            185.199.109.153
            185.199.108.153
```

DNS (the Domain Name System) works like a phone book. My computer cannot connect to a name, only to an IP address, so it asked a DNS server to turn `ryanjsbetta-07.github.io` into addresses. The answer has four IPv4 addresses (`185.199.x.153`) and four IPv6 addresses (`2606:50c0:...`). Several addresses mean the site is served from more than one GitHub server. "Non-authoritative" means the answer came from my internet provider's caching DNS server, not from GitHub's own server.

![nslookup](nslookup.png)

## 6. Static or dynamic?

My site is **static**, because GitHub Pages sends the same files (`index.html`, `style.css`, `script.js`, `data.json` and my photos) to every visitor exactly as they are stored. The server does no processing and keeps no database. All the changes happen in the visitor's browser, where my JavaScript builds the cards, filters and sorts them, and saves favourites and new houses in `localStorage`.

## 7. From typing the URL to seeing the page

1. My browser checks whether it already has a saved copy of the page.
2. It asks DNS for the IP address of `ryanjsbetta-07.github.io`.
3. It connects to that address and sets up an encrypted HTTPS connection.
4. It sends a `GET` request for the page, and the server replies `200 OK` with `index.html`.
5. The browser reads the HTML and requests `style.css`, `script.js` and my photos.
6. My JavaScript runs, requests `data.json` with `fetch()`, builds the cards and shows the page.
