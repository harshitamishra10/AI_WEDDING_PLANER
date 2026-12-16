const DEFAULT_USER_ID = "000000000000000000000000";

const protect = (req, res, next) => {
  req.user = { id: DEFAULT_USER_ID };
  next();
};
export default protect;