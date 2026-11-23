
import mongoose from "mongoose";

export const getHealth = (req, res) => {
  const databaseConnected = mongoose.connection.readyState === 1;
  res.status(200).json({
    success: true,
    message: databaseConnected ? "NEXORA Backend is healthy" : "Database is not connected",
    status: databaseConnected ? "OK" : "DEGRADED",
    database: databaseConnected ? "connected" : "disconnected",
    timestamp: new Date().toISOString(),
  });
};
