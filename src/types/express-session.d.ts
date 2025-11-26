import "express-session";
declare module "express-session" {
  interface SessionData {
    oAuthState?: string;
    pkceVerfier?: string;
    token?: {
      access_token?: string;
      refresh_token?: string;
      id_token?: string;
      scopes?: string;
      token_type?: string;
      expiry_date?: string;
    };
  }
}
