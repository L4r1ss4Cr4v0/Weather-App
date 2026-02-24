import Constants from "expo-constants";

jest.mock("expo-constants", () => ({
  expoConfig: {
    extra: {
      APIKEY: "TEST_KEY_123",
    },
  },
}));

test("Confirm APIKEY value's read", async () => {
  expect(Constants.expoConfig?.extra?.APIKEY).toBeDefined();
});
