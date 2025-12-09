export default function validateBodyIsJson(req, res, next) {

  if (req.body === undefined) {
    return res.status(400).json({ message: 'Body is missing or malformed JSON' });
  }


  if (Object.keys(req.body).length === 0) {
    return res.status(400).json({ message: 'Request body cannot be empty' });
  }

  next();
}
