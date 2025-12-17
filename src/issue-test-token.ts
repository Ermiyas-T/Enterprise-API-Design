import jwt from "jsonwebtoken";
import config from "./config.ts";

const payload = {
  sub: "216c1653-7b13-49bd-9499-53007ead0126",
};
const token = jwt.sign(payload, config.appSecret, {
  expiresIn: "1h",
  issuer: "api_mastery",
});

console.log(token);
