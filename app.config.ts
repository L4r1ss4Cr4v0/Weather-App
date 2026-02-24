import "dotenv/config";

export default ({ config }: any) => ({
  ...config,
  extra: {
    apiKey: process.env.APIKEY,
  },
});
