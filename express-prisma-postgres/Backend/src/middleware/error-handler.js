export function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  if (err.code === "P2025") {
    return res.status(404).json({
      message: "Todo not found.",
    });
  }

  console.error(err);

  return res.status(500).json({
    message: "Something went wrong.",
  });
}
