const ceCertificates = require('./data/india-chartered-engineer-certificates-matrix.json');
const usefulLives = require('./data/industrial-asset-useful-lives-schedule-ii.json');
const indAs36 = require('./data/ind-as-36-industrial-impairment-framework.json');
const tevLie = require('./data/tev-study-and-lie-monitoring-framework.json');
const services = require('./data/tecons-services-directory.json');

module.exports = {
  ceCertificates,
  usefulLives,
  indAs36,
  tevLie,
  services,
  getAssetUsefulLife(keyword) {
    return usefulLives.find(a => a.asset_class.toLowerCase().includes(String(keyword).toLowerCase())) || null;
  }
};
