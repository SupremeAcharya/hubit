const validate = (schema) => async (req, res, next) => {
  try {
    const parseBody = await schema.parseAsync(req.body);
    req.body = parseBody;

    next();
  } catch (err) {
    const error = JSON.parse(err);
    console.log(err);
    return res.status(400).json({
      message: error[0].message,
      error: "User input error",
      statusCode: 400,
    });
  }
};

export default validate;
