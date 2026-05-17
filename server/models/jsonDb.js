const fs = require('fs');
const path = require('path');

// Simple helper to generate random Mongo-like Object IDs
function generateObjectId() {
  const timestamp = Math.floor(new Date().getTime() / 1000).toString(16).padStart(8, '0');
  const machine = Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
  const processId = Math.floor(Math.random() * 65535).toString(16).padStart(4, '0');
  const counter = Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
  return timestamp + machine + processId + counter;
}

class JsonDbModel {
  constructor(modelName, defaultData = []) {
    this.modelName = modelName;
    this.filePath = path.join(__dirname, '..', 'data', `${modelName.toLowerCase()}s.json`);
    
    // Ensure data directory exists
    const dir = path.dirname(this.filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    // Ensure JSON file exists
    if (!fs.existsSync(this.filePath)) {
      fs.writeFileSync(this.filePath, JSON.stringify(defaultData, null, 2));
    }
  }

  _read() {
    try {
      if (!fs.existsSync(this.filePath)) return [];
      const content = fs.readFileSync(this.filePath, 'utf8');
      return JSON.parse(content || '[]');
    } catch (e) {
      console.error(`Error reading mock JSON db for ${this.modelName}:`, e);
      return [];
    }
  }

  _write(data) {
    try {
      fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2), 'utf8');
    } catch (e) {
      console.error(`Error writing mock JSON db for ${this.modelName}:`, e);
    }
  }

  // Replicates Model.find()
  find(query = {}) {
    let records = this._read();
    
    // Simple filter matching
    if (Object.keys(query).length > 0) {
      records = records.filter(item => {
        for (let key in query) {
          if (query[key] && typeof query[key] === 'object' && !Array.isArray(query[key])) {
            // Support Mongoose operators like $in or $gte / $lte
            const operators = query[key];
            for (let op in operators) {
              if (op === '$in') {
                const values = operators[op];
                if (Array.isArray(item[key])) {
                  // check if any matches
                  if (!item[key].some(val => values.includes(val))) return false;
                } else {
                  if (!values.includes(item[key])) return false;
                }
              }
              if (op === '$gte' && item[key] < operators[op]) return false;
              if (op === '$lte' && item[key] > operators[op]) return false;
            }
          } else {
            // Standard direct match
            if (item[key] !== query[key]) return false;
          }
        }
        return true;
      });
    }

    // Build chainable query builder
    const queryChain = {
      data: records,
      sort: function(sortObj) {
        if (!sortObj) return this;
        const key = Object.keys(sortObj)[0];
        const desc = sortObj[key] === -1;
        this.data.sort((a, b) => {
          if (a[key] === undefined) return 1;
          if (b[key] === undefined) return -1;
          if (a[key] < b[key]) return desc ? 1 : -1;
          if (a[key] > b[key]) return desc ? -1 : 1;
          return 0;
        });
        return this;
      },
      limit: function(num) {
        if (num > 0) {
          this.data = this.data.slice(0, num);
        }
        return this;
      },
      exec: async function() {
        return this.data;
      },
      // Makes it awaitable directly without .exec()
      then: function(resolve, reject) {
        return Promise.resolve(this.data).then(resolve, reject);
      }
    };

    return queryChain;
  }

  async findOne(query = {}) {
    const records = this._read();
    const match = records.find(item => {
      for (let key in query) {
        if (item[key] !== query[key]) return false;
      }
      return true;
    });
    return match || null;
  }

  async findById(id) {
    const records = this._read();
    return records.find(item => item._id === id || item.id === id) || null;
  }

  async create(doc) {
    const records = this._read();
    const newDoc = {
      _id: generateObjectId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...doc
    };
    records.push(newDoc);
    this._write(records);
    return newDoc;
  }

  async insertMany(docs) {
    const records = this._read();
    const newDocs = docs.map(doc => ({
      _id: generateObjectId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...doc
    }));
    records.push(...newDocs);
    this._write(records);
    return newDocs;
  }

  async findByIdAndUpdate(id, updateData, options = {}) {
    const records = this._read();
    const index = records.findIndex(item => item._id === id || item.id === id);
    if (index === -1) return null;
    
    // Perform update
    const updated = {
      ...records[index],
      ...updateData,
      updatedAt: new Date().toISOString()
    };
    records[index] = updated;
    this._write(records);
    return updated;
  }

  async findByIdAndDelete(id) {
    const records = this._read();
    const index = records.findIndex(item => item._id === id || item.id === id);
    if (index === -1) return null;
    
    const deleted = records[index];
    records.splice(index, 1);
    this._write(records);
    return deleted;
  }

  async deleteMany(query = {}) {
    if (Object.keys(query).length === 0) {
      this._write([]);
      return { deletedCount: 0 };
    }
    
    let records = this._read();
    const originalLength = records.length;
    
    records = records.filter(item => {
      for (let key in query) {
        if (item[key] === query[key]) return false; // remove if matches query
      }
      return true;
    });
    
    this._write(records);
    return { deletedCount: originalLength - records.length };
  }

  async countDocuments(query = {}) {
    const results = await this.find(query);
    return results.length;
  }
}

module.exports = JsonDbModel;
