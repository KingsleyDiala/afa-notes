const config = {
  api_key: process.env.NEXT_PUBLIC_API_KEY as string,
  api_url: process.env.NEXT_PUBLIC_API_URL as string,
  auth_session_key: process.env.NEXT_PUBLIC_AUTH_SESSION_KEY as string,
  auth_Secret: process.env.NEXT_PUBLIC_AUTH_SECRET as string,
  github_client_id: process.env.NEXT_PUBLIC_GITHUB_CLIENT_ID as string,
  github_client_secret: process.env.NEXT_PUBLIC_GITHUB_CLIENT_SECRET as string,
};

export default config;