This project implements a simple web + CLI service for sharing files directly between peers over the internet and local networks. It favors minimal setup, low-latency transfers and end-to-end encryption. A small signaling server helps peers find each other; actual file data flows peer-to-peer when possible (WebRTC or direct TCP).

Key features
	•	Instant one-to-one file transfers (web UI + CLI).
	•	Peer-to-peer data channel (WebRTC) for fast transfers; fallback to server-relay if NAT prevents direct connection.
	•	End-to-end encryption for file payloads.
	•	Optional ephemeral sessions (no persistent storage on server).
	•	Cross-platform web UI (desktop/mobile) and command-line client.
	•	Transfer resumption for interrupted uploads (chunked uploads with checksums).
	•	Simple API for integration and automation.
