import pc from 'picocolors';

const requestLogger = (req, res, next) => {
  const now = new Date().toISOString();
  const { method, originalUrl } = req;

  // Use color coding: Green for success, yellow for info
  console.log(
    `${pc.dim(now)} ${pc.bold(pc.green(method))} ${pc.blue(originalUrl)}`
  );

  next();
};

export default requestLogger;