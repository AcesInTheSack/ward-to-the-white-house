import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.orcritters.wardtothewhitehouse",
  appName: "Ward to the White House",
  webDir: "www",
  ios: {
    contentInset: "never",
    backgroundColor: "#1f4bd8",
  },
};

export default config;
