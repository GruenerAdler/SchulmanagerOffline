import config from "./app.json";

const isDev = process.env.APP_VARIANT === "development";

config.expo.name = isDev
  ? "DEV SchulmanagerOffline"
  : "SchulmanagerOffline";

config.expo.android.package = isDev
  ? "com.grueneradler.SchulmanagerOffline.dev"
  : "com.grueneradler.SchulmanagerOffline";

export default config;