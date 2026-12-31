export default async function handler(req, res) {
  fetch(`${process.env.API_URL}/health`).catch(() => {});
  res.status(200).json({ ok: true });
}
