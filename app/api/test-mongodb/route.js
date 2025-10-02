import { connectToDatabase } from '../../../lib/mongodb';

export async function GET() {
  try {
    const { db } = await connectToDatabase();
    
    // Test the connection by listing collections
    const collections = await db.listCollections().toArray();
    
    return Response.json({
      success: true,
      message: 'MongoDB connection successful!',
      collections: collections.map(col => col.name),
      database: db.databaseName
    });
  } catch (error) {
    console.error('MongoDB connection error:', error);
    return Response.json({
      success: false,
      message: 'MongoDB connection failed',
      error: error.message
    }, { status: 500 });
  }
}

export async function POST() {
  try {
    const { db } = await connectToDatabase();
    
    // Test insert operation
    const testCollection = db.collection('test');
    const result = await testCollection.insertOne({
      message: 'Test document',
      timestamp: new Date(),
      test: true
    });
    
    return Response.json({
      success: true,
      message: 'Test document inserted successfully!',
      insertedId: result.insertedId
    });
  } catch (error) {
    console.error('MongoDB insert error:', error);
    return Response.json({
      success: false,
      message: 'MongoDB insert failed',
      error: error.message
    }, { status: 500 });
  }
}
