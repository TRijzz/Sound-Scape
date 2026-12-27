// Reuse the connection across requests in a warm function instance.
let initialization;

module.exports = async (req, res) => {
  try {
    if (!initialization) {
      initialization = Promise.all([
        import('../server/index.js'),
        import('../server/src/config/db.js')
      ]).then(async ([{ default: app }, { connectDB }]) => {
        await connectDB();
        return app;
      }).catch((error) => {
        initialization = undefined;
        throw error;
      });
    }
    const app = await initialization;
    return app(req, res);
  } catch (error) {
    console.error('API initialization failed:', error.message);
    return res.status(503).json({ message: 'Database or API unavailable' });
  }
};
