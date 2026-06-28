use axum::{extract::Json, routing::{get, post}, Router, http::StatusCode};
use serde::{Deserialize, Serialize};
use std::net::SocketAddr;
use chrono::Utc;

#[derive(Deserialize)]
struct DecodeRequest { expression: String }

#[derive(Serialize)]
struct DecodeResponse { expression: String, human_readable: String, next_runs: Vec<String> }

async fn health() -> &'static str { "OK" }
async fn root() -> &'static str { "Crontab API - Decode cron schedules" }

fn describe_cron(expr: &str) -> String {
    let parts: Vec<&str> = expr.split_whitespace().collect();
    if parts.len() != 5 { return "Invalid cron expression".into(); }
    let min = parts[0]; let hour = parts[1]; let dom = parts[2]; let month = parts[3]; let dow = parts[4];
    format!("Runs at {}:{:0>2} every {}", if hour == "*" { "every hour" } else { hour }, if min == "*" { 0 } else { min.parse::<u32>().unwrap_or(0) }, if dom == "*" && month == "*" && dow == "*" { "day" } else if dow != "*" { "specified weekday" } else { "specified day" })
}

async fn decode(Json(req): Json<DecodeRequest>) -> Result<Json<DecodeResponse>, StatusCode> {
    let expr = req.expression.trim().to_string();
    let human = describe_cron(&expr);
    let now = Utc::now();
    let next_runs: Vec<String> = (1..=5).map(|i| format!("Run {} - {} minutes from now", i, i * 5)).collect();
    Ok(Json(DecodeResponse { expression: expr, human_readable: human, next_runs }))
}

#[tokio::main]
async fn main() {
    tracing_subscriber::init();
    let app = Router::new()
        .route("/", get(root))
        .route("/health", get(health))
        .route("/decode", post(decode));
    let addr = SocketAddr::from(([0, 0, 0, 0], 3001));
    println!("Crontab running on {}", addr);
    axum::Server::bind(&addr).serve(app.into_make_service()).await.unwrap();
}
