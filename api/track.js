export default async function handler(req, res) {
  if (req.method === "POST") {
    try {
      const body = await req.json();
      console.log("Video event received:", body);
      // Here you can save body to a database or a log
      res.status(200).json({ message: "Event logged" });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Error logging event" });
    }
  } else {
    res.status(405).json({ message: "Method not allowed" });
  }
}
