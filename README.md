# Web Security CTF — 10 Challenges (offline lab)

Everything is simulated in the browser. No internet, no real target, nothing leaves your machine.

## Run it on Kali

    unzip web-security-ctf.zip
    cd web-security-ctf
    python3 -m http.server 8765

Then open:  http://127.0.0.1:8765/

Stop the server with Ctrl+C.

## Why a server and not file://

Challenge 8 needs /robots.txt and /archive/backup-2019/ to resolve as real
site paths, and the pages share assets/. Opening index.html directly with
file:// mostly works, but those paths and localStorage behave differently.

## Files

    index.html                      lab hub: scoring, timer, hints
    assets/style.css                shared styling
    assets/lab.js                   shared helpers (flag decode, hash, query params)
    source.html                     01 view source
    invoice.html?id=1001            02 IDOR
    note.html                       03 base64
    login.html                      04 SQL injection
    terminal.html                   05 restricted shell
    fetcher.html?url=               06 SSRF
    search.html?q=                  07 reflected XSS
    robots.txt                      08 enumeration
    archive/backup-2019/            08 exposed backup
    bank.html / attacker.html       09 CSRF
    student.html?id=201             10 IDOR

## Reset

Reset progress button on the hub, or clear this origin's localStorage.
