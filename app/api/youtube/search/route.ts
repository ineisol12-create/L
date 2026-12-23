import {NextRequest,NextResponse} from "next/server";
export const dynamic="force-dynamic";
export async function GET(req:NextRequest){
 const key=process.env.YOUTUBE_API_KEY;
 if(!key)return NextResponse.json({error:"Add YOUTUBE_API_KEY in Vercel Environment Variables."},{status:503});
 const q=(req.nextUrl.searchParams.get("q")||"art fashion gaming music").trim();
 const publishedAfter=req.nextUrl.searchParams.get("after")||"";
 try{
  const u=new URL("https://www.googleapis.com/youtube/v3/search");
  const params=new URLSearchParams({part:"snippet",type:"video",videoLicense:"creativeCommon",maxResults:"20",order:"viewCount",q,key});
  if(publishedAfter)params.set("publishedAfter",publishedAfter);
  u.search=params.toString();
  const r=await fetch(u,{cache:"no-store"}),d=await r.json();
  if(!r.ok)return NextResponse.json({error:d.error?.message||"YouTube search failed"},{status:r.status});
  const ids=(d.items||[]).map((x:any)=>x.id.videoId).filter(Boolean);
  let stats:any={};
  if(ids.length){const su=new URL("https://www.googleapis.com/youtube/v3/videos");su.search=new URLSearchParams({part:"statistics,contentDetails",id:ids.join(","),key}).toString();const sr=await fetch(su,{cache:"no-store"});const sd=await sr.json();for(const x of sd.items||[])stats[x.id]=x.statistics||{};}
  const items=(d.items||[]).map((x:any)=>({id:x.id.videoId,title:x.snippet.title,channel:x.snippet.channelTitle,thumbnail:x.snippet.thumbnails?.medium?.url,publishedAt:x.snippet.publishedAt,watchUrl:"https://www.youtube.com/watch?v="+x.id.videoId,license:"Creative Commons metadata filter",views:Number(stats[x.id.videoId]?.viewCount||0),likes:Number(stats[x.id.videoId]?.likeCount||0),comments:Number(stats[x.id.videoId]?.commentCount||0)}));
  return NextResponse.json({items,sort:"highest view count first",note:"Views are current totals, not proof of licence or permission."},{headers:{"Cache-Control":"no-store"}});
 }catch{return NextResponse.json({error:"Could not reach YouTube."},{status:502});}
}