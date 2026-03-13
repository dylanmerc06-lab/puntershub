// Netlify serverless function — proxies The Racing API
const RACING_API_BASE = "https://api.theracingapi.com/v1";

const USERNAME = process.env.RACING_USERNAME || "";
const PASSWORD = process.env.RACING_PASSWORD || "";

exports.handler = async (event) => {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json",
  };

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 200, headers, body: "" };
  }

  // Strip function prefix to get just /racecards/today etc
  let apiPath = (event.path || "")
    .replace("/.netlify/functions/racing", "")
    .replace(/^\/api/, "");
  if (!apiPath || apiPath === "/") apiPath = "/racecards/today";

  // Query string is separate from path
  const params = event.queryStringParameters || {};
  const qs = Object.keys(params).length
    ? "?" + new URLSearchParams(params).toString()
    : "";

  const url = `${RACING_API_BASE}${apiPath}${qs}`;
  const auth = Buffer.from(`${USERNAME}:${PASSWORD}`).toString("base64");

  try {
    const response = await fetch(url, {
      headers: { Authorization: `Basic ${auth}`, Accept: "application/json" },
    });
    const text = await response.text();
    let data;
    try { data = JSON.parse(text); } catch(e) { data = { raw: text }; }
    return { statusCode: response.status, headers, body: JSON.stringify(data) };
  } catch (err) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: err.message }) };
  }
};
