export const chatWithAi = async (req, res, next) => {
  try {
    const message = typeof req.body.message === "string" ? req.body.message.trim() : "";
    if (!message) return res.status(400).json({ success: false, message: "Message is required" });
    if (message.length > 5000) return res.status(400).json({ success: false, message: "Message is too long" });

    const serviceUrl = process.env.AI_SERVICE_URL || "http://localhost:8000";
    const response = await fetch(`${serviceUrl}/api/v1/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, user_id: req.user._id.toString(), role: req.user.role }),
      signal: AbortSignal.timeout(30000),
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) return res.status(502).json({ success: false, message: payload.detail || "AI service request failed" });
    res.json({ success: true, data: { response: payload.ai_response || payload.response, sources: payload.sources || [] } });
  } catch (error) {
    if (error.name === "TimeoutError" || error.name === "AbortError") {
      return res.status(504).json({ success: false, message: "AI service timed out" });
    }
    next(error);
  }
};
