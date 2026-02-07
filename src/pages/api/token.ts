import type { NextApiRequest, NextApiResponse } from "next";
import { Codex } from "@codex-data/sdk";
import gql from "graphql-tag";

const apiKey = process.env.NEXT_PUBLIC_CODEX_API_KEY || "";

const GET_COMPLETE_TOKEN_DATA = gql`
  query GetCompleteTokenData($address: String!, $networkId: Int!) {
    getTokenPrices(inputs: [{ address: $address, networkId: $networkId }]) {
      priceUsd
      timestamp
      address
    }

    filterTokens(filters: { network: [$networkId] }, phrase: $address, limit: 1) {
      results {
        volume24
        liquidity
        marketCap
        change24
        high24
        low24
        buyCount24
        sellCount24
        txnCount24
        createdAt
        holders
        token {
          address
          name
          symbol
          decimals
          info {
            circulatingSupply
            totalSupply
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

  const { address, networkId } = req.query;

  if (!address || !networkId) {
    return res.status(400).json({ error: "Missing address or networkId" });
  }

  try {
    const sdk = new Codex(apiKey);
    const data = await sdk.query(GET_COMPLETE_TOKEN_DATA, {
      address: address as string,
      networkId: parseInt(networkId as string, 10),
    });

    res.status(200).json(data);
  } catch (error) {
    console.error("API Error:", error);
    res.status(500).json({
      error: error instanceof Error ? error.message : "Failed to fetch token data",
    });
  }
}
