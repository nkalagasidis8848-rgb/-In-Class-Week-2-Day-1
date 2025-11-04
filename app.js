const { MongoClient } = require('mongodb');

// Create Instance of MongoClient for mongodb
const client = new MongoClient('mongodb://127.0.0.1:27017/nodemongo');

// Connect to database
client.connect()
  .then(() => {
    console.log('Connected Successfully!');

    const dbo = client.db('nodemongo');

    // Update one document
    var myquery = { address: 'Valley 345' };
    var newvalues = { $set: { name: "Mickey", address: "Canyon 123" } };

    dbo.collection('customers').updateOne(myquery, newvalues).then(function() {
      console.log("1 document updated");
      client.close();
    });

  })
  .catch(error => console.log('Failed to connect', error));
