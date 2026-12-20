export function notFoundHandler(_req, res) {
  res.status(404).json({ message: "API endpoint not found." });
}

export function errorHandler(error, _req, res, _next) {
  console.error("API request failed:", error);
  res.status(error.status || 500).json({
    message: error.status && error.status < 500
      ? error.message
      : "An unexpected server error occurred.",
  });
}
