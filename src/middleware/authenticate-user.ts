import { auth } from "express-oauth2-jwt-bearer";
import config from "../config.ts";

const jwtCheck = auth({
  audience: config.auth0.audience,
  issuerBaseURL: config.auth0.issuerBaseURL,
  tokenSigningAlg: "RS256",
});

export default jwtCheck;
