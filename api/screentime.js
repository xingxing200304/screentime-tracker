const data = {};

module.exports = function handler(req, res) {
  const app = req.query.app;
  if (!app) return res.json({ error: 'missing app' });

  const now = new Date().toISOString();
  if (!data[app]) data[app] = [];

  const last = data[app][data[app].length - 1];
  const isOpen = !last || last.type === 'close';

  data[app].push({ type: isOpen ? 'open' : 'close', time: now });

  res.json({ app, status: isOpen ? 'opened' : 'closed', time: now, log: data[app].slice(-20) });
};
