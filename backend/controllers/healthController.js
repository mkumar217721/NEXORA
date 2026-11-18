
export const getHealth = (req, res) => {
  res.status(200).json({
    success: true,
    message: "NEXORA Backend is healthy",
    status: "OK",
    timestamp: new Date().toISOString(),
  });
};
