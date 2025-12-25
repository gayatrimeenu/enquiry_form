let { MongoClient } = require('mongodb');
let url = 'mongodb://127.0.0.1:27017';
let client = new MongoClient(url);


let dbConnection = async () => {
    await client.connect();
    let dbName = 'enquiryProject';
    let db = client.db(dbName);
    return db;
}

module.exports = { dbConnection }