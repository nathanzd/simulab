// Keep development at / while supporting project sites on GitHub Pages.
module.exports = ({ config }) => {
  const baseUrl = process.env.SIMULAB_BASE_URL;
  if (!baseUrl) return config;
  return { ...config, experiments: { ...config.experiments, baseUrl } };
};
