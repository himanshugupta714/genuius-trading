import type { NextApiRequest, NextApiResponse } from "next";
import { Codex } from "@codex-data/sdk";
import gql from "graphql-tag";

const apiKey = process.env.NEXT_PUBLIC_CODEX_API_KEY || "";

const GET_TRENDING_TOKENS = gql`
  query GetTrendingTokens($networkId: Int!, $limit: Int!, $minVolume: Float!) {
    filterTokens(
      filters: { network: [$networkId], volume24: { gt: $minVolume } }
      limit: $limit
      rankings: [{ attribute: volume24, direction: DESC }]
    ) {
      results {
        volume24
        liquidity
        marketCap
        change24
        token {
          address
          name
          symbol
          info {
            imageThumbUrl
          }
        }
      }
    }
  }
`;

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { networkId, limit = "10" } = req.query;

  if (!networkId) {
    return res.status(400).json({ error: "Missing networkId" });
  }

  try {
    const sdk = new Codex(apiKey);
    const data = await sdk.query(GET_TRENDING_TOKENS, {
      networkId: parseInt(networkId as string, 10),
      limit: parseInt(limit as string, 10),
      minVolume: 100000,
    });

    res.status(200).json(data);
  } catch (error) {
    console.error("API Error:", error);
    res.status(500).json({
      error: error instanceof Error ? error.message : "Failed to fetch trending tokens",
    });
  }
}
