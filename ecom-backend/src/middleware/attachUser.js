export function attachUser(req, res, next) {
  const header = req.headers["x-user-id"];
  const id = parseInt(header);
  req.userId = Number.isInteger(id) ? id : 1;
  next();
}
