const {MongoClient}=require('../server/node_modules/mongodb');
(async()=>{
  const db=new MongoClient('mongodb://127.0.0.1:'+(process.env.SANDBOX_DBPORT||27698),{serverSelectionTimeoutMS:1500});
  try {await db.db('admin').command({shutdown:1})}catch{}finally{await db.close()}
})();
