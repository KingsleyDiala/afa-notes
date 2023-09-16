import { NextApiRequest, NextApiResponse } from "next";
import { getSession } from "next-auth/react";
import { ApiCore } from "@/helpers/api/apiCore";

const api = new ApiCore();

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).end(); // Method Not Allowed
  }

  try {
    const session = await getSession({ req });
    if (!session) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const credentials = req.body; // Assuming the credentials are in the request body

    const response = await api.create(
      "/auth/account/otp/validate",
      credentials
    );

    if (response.status === 200) {
      return res.status(200).json(response.data);
    } else {
      return res.status(response.status).json(response.data);
    }
  } catch (error) {
    console.error("Error during callback:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
}
