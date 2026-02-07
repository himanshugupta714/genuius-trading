import type { GetServerSideProps } from "next";
import { DEFAULT_TOKEN } from "@/lib/constants";

const HomePage = () => null;

export const getServerSideProps: GetServerSideProps = async () => ({
  redirect: {
    destination: `/token/${DEFAULT_TOKEN.ADDRESS}?networkId=${DEFAULT_TOKEN.NETWORK_ID}`,
    permanent: false,
  },
});

export default HomePage;
