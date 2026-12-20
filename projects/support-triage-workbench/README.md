# Relay — Support Triage Workbench

A small, responsive support-operations prototype showing how an inbox can surface a suggested category, priority, next step, and editable reply draft while keeping a person responsible for the decision.

## Run locally

Open `index.html` in a browser. No build step or dependencies are required.

## What works in this prototype

- Select one of four sample support tickets to update the detail pane and draft.
- Review the decision trace behind the displayed triage suggestion.
- Edit the reply draft and click **Approve & send** to see a local demo confirmation.
- Resize to a narrow viewport to see the responsive layout.

## Honest scope

This version uses fixed sample data and transparent, illustrative rules. It does **not** call an AI model, send a message, access customer/order systems, or persist changes. The approve button only displays a local confirmation. A production version would need authenticated APIs, policy-grounded responses, input validation, audit logging, privacy controls, tests, and explicit human approval for consequential actions.

## Stack

HTML, CSS, and vanilla JavaScript. The prototype is intentionally dependency-free so it can be reviewed quickly before a backend and model provider are selected.

