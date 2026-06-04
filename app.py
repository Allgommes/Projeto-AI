from __future__ import annotations

import os
import sqlite3
from pathlib import Path

from flask import Flask, jsonify, request


BASE_DIR = Path(__file__).resolve().parent
DATABASE_PATH = BASE_DIR / "data" / "contacts.db"

app = Flask(__name__, static_folder=".", static_url_path="")


def get_connection() -> sqlite3.Connection:
    connection = sqlite3.connect(DATABASE_PATH)
    connection.row_factory = sqlite3.Row
    return connection


def init_database() -> None:
    DATABASE_PATH.parent.mkdir(parents=True, exist_ok=True)

    with get_connection() as connection:
        connection.execute(
            """
            CREATE TABLE IF NOT EXISTS contact_messages (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                subject TEXT NOT NULL,
                message TEXT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
            """
        )
        connection.commit()


@app.get("/")
def serve_index() -> object:
    return app.send_static_file("index.html")


@app.get("/api/health")
def healthcheck() -> object:
    return jsonify({"status": "ok"})


@app.post("/api/contact")
def save_contact() -> object:
    payload = request.get_json(silent=True) or {}

    name = str(payload.get("name", "")).strip()
    email = str(payload.get("email", "")).strip()
    subject = str(payload.get("subject", "")).strip()
    message = str(payload.get("message", "")).strip()

    if not all([name, email, subject, message]):
        return jsonify({"message": "Preencha todos os campos obrigatorios."}), 400

    with get_connection() as connection:
        cursor = connection.execute(
            """
            INSERT INTO contact_messages (name, email, subject, message)
            VALUES (?, ?, ?, ?)
            """,
            (name, email, subject, message),
        )
        connection.commit()

    return (
        jsonify(
            {
                "id": cursor.lastrowid,
                "message": "Mensagem recebida com sucesso.",
            }
        ),
        201,
    )


if __name__ == "__main__":
    init_database()
    debug_mode = os.getenv("FLASK_DEBUG", "0") == "1"
    app.run(debug=debug_mode)