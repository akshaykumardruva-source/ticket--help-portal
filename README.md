# Ticket Help Portal

A small web tool for Indian Railways passengers who can't travel. It checks name change options, estimates cancellation deductions drafts a request letter and creates calendar reminders for deadlines. It does **not** sell or transfer tickets.

> Unofficial concept, not affiliated with IRCTC or Indian Railways.

## Run
Open `index.html` in a browser. No build step or server.

## Test
`node --test` (Node 18+)

## How it works
```mermaid
flowchart LR
  Form[index.html] --> UI[app.js] --> Rules[rules.js]
```

## Limitations
- Manual input; no live PNR data
- Never collects age, gender or phone numbers
- RAC and waiting list tickets are not covered
- Flat cancellation charges are not calculated
- Rules were checked against web sources on 28 Dec 2026 and may change

## Built with
HTML, CSS, JavaScript. Developed with help from an AI assistant.
