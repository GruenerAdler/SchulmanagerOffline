export default ({ config }) => {
  const isDev = process.env.APP_VARIANT === "development";

  return {
    ...config,
    name: isDev ? "DEV SchulmanagerOffline" : "SchulmanagerOffline",
    android: {
      ...config.android,
      package: isDev
        ? "com.grueneradler.SchulmanagerOffline.dev"
        : "com.grueneradler.SchulmanagerOffline",
    },
  };
};