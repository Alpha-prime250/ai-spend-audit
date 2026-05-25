export function auditTool(tool: any) {
  let recommendation = "Current plan is optimized";
  let savings = 0;

  if (tool.name === "ChatGPT") {
    if (tool.plan === "Team" && tool.seats <= 2) {
      recommendation = "Downgrade to Plus";
      savings = 10 * tool.seats;
    }
  }

  if (tool.name === "Cursor") {
    if (tool.plan === "Business" && tool.seats < 5) {
      recommendation = "Switch to Cursor Pro";
      savings = 20 * tool.seats;
    }
  }

  return {
    recommendation,
    savings
  };
}