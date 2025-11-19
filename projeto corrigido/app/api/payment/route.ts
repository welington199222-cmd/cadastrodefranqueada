import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    // mock response
    return NextResponse.json({success:true, message:"API funcionando", body});
  } catch(e:any){
    return NextResponse.json({success:false, error:e.message},{status:500});
  }
}