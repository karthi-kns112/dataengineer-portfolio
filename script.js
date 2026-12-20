// Edit this list to describe how you work at each stage of a pipeline.
const stages = [
  { name: "Source", title: "Understand where the data comes from",
    text: "I profile APIs, databases and event streams first, agreeing on schemas and ownership before writing code.",
    tools: "PostgreSQL, REST APIs, CDC with Debezium" },
  { name: "Ingest", title: "Move it reliably",
    text: "Idempotent loads, retries and dead-letter queues so a failed run never means missing or duplicated rows.",
    tools: "Kafka, Airbyte, AWS Kinesis, Python" },
  { name: "Transform", title: "Clean and model it",
    text: "Versioned, tested transformations that turn raw events into well-defined business tables.",
    tools: "Spark, dbt, SQL, Pandas" },
  { name: "Store", title: "Keep it fast and affordable",
    text: "Partitioning, clustering and lifecycle rules that keep queries quick and storage costs predictable.",
    tools: "Snowflake, BigQuery, Delta Lake, S3" },
  { name: "Serve", title: "Make it useful",
    text: "Dashboards, APIs and feature tables with freshness checks, so consumers know when to trust the numbers.",
    tools: "Looker, Superset, Airflow, Great Expectations" }
];

const pipeline = document.getElementById("pipeline");
const panel = document.getElementById("stagePanel");
let buttons = [];

function select(i) {
  buttons.forEach((b, idx) => {
    b.setAttribute("aria-selected", idx === i);
    b.tabIndex = idx === i ? 0 : -1;
    b.classList.toggle("done", idx < i);
  });
  const s = stages[i];
  panel.setAttribute("aria-labelledby", "stage-" + i);
  panel.innerHTML = `<h3>${s.title}</h3><p>${s.text}</p><p class="tools">${s.tools}</p>`;
}

stages.forEach((s, i) => {
  const b = document.createElement("button");
  b.className = "stage";
  b.id = "stage-" + i;
  b.setAttribute("role", "tab");
  b.textContent = s.name;
  b.addEventListener("click", () => select(i));
  b.addEventListener("keydown", (e) => {
    const move = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!move) return;
    e.preventDefault();
    const next = (i + move + stages.length) % stages.length;
    select(next);
    buttons[next].focus();
  });
  pipeline.appendChild(b);
  buttons.push(b);
});

select(0);
document.getElementById("year").textContent = new Date().getFullYear();
