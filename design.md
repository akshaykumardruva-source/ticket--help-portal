# Design notes

## Problem
Passengers who can't travel may not know their legal options or deadlines. Demand is not yet validated.

## Flow
```mermaid
flowchart TD
  A[Ticket details] --> B{Eligible person travelling?}
  B -- Yes --> C{24h or more?}
  C -- Yes --> D[Request letter, visit reservation office]
  C -- No --> E[Show cancellation estimate]
  B -- No --> E
```

## Guidelines
- No resale, buyer matching or ticket payments
- Never ask for IRCTC passwords, OTPs or Aadhaar
- No user data is stored or sent

## Next steps
Interview passengers, add Hindi, add deadline reminders.
