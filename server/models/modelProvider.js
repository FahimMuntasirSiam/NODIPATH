const JsonDbModel = require('./jsonDb');

function getModel(modelName, mongooseModel) {
  const jsonModel = new JsonDbModel(modelName);
  
  // Return a Proxy that wraps both the Mongoose model and the local JSON file engine
  return new Proxy(mongooseModel, {
    get: function(target, prop) {
      // Check if we are running in local fallback database mode
      if (global.useLocalJSONDb) {
        if (jsonModel[prop]) {
          if (typeof jsonModel[prop] === 'function') {
            return jsonModel[prop].bind(jsonModel);
          }
          return jsonModel[prop];
        }
      }
      
      // Default to Mongoose model
      const value = Reflect.get(target, prop);
      if (typeof value === 'function') {
        return value.bind(target);
      }
      return value;
    }
  });
}

module.exports = getModel;
