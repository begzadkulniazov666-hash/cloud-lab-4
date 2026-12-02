module.exports = (req, res) => {
  res.status(200).json({
    message: "Привет от PaaS!",
    app_env: process.env.APP_ENV || "не задана",
    time: new Date().toISOString()
  });
};
