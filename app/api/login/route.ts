// import { NextRequest, NextResponse } from 'next/server';
// import clientPromise from '@/lib/mongodb';
// import { MongoClient } from 'mongodb';

// export async function POST(request: NextRequest) {
//   let client: MongoClient | null = null;

//   try {
//     const body = await request.json();
//     const { email, password } = body;

//     // Log for debugging
//     console.log('Login request received:', { email, password });

//     // Validate required fields
//     if (!email || !password) {
//       return NextResponse.json(
//         { message: 'Email and password are required', success: false },
//         { status: 400 }
//       );
//     }

//     // Connect to MongoDB
//     client = await clientPromise;
//     const db = client.db();
//     const usersCollection = db.collection('users');

//     // Check if user exists and password matches
//     const user = await usersCollection.findOne({ email, password });
    
//     if (!user) {
//       return NextResponse.json(
//         { message: 'Invalid email or password', success: false },
//         { status: 401 }
//       );
//     }

//     console.log('User logged in successfully:', user._id);

//     // Generate token with user info
//     const userData = {
//       id: user._id.toString(),
//       name: user.name,
//       email: user.email,
//     };
//     const token = Buffer.from(JSON.stringify(userData)).toString('base64');

//     return NextResponse.json({
//       success: true,
//       message: 'Login successful',
//       token,
//       user: userData,
//     });
//   } catch (error) {
//     console.error('Login error:', error);
//     return NextResponse.json(
//       { message: 'Internal server error', success: false },
//       { status: 500 }
//     );
//   }
// }
