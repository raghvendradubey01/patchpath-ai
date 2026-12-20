import { z } from "zod";
import { parseIssueUrl, githubJson, type RepoContext } from "@/lib/github";
import { runPipeline } from "@/lib/pipeline";
export const runtime = "nodejs";
const requestSchema=z.object({issueUrl:z.string().url().max(500)});
export async function POST(req:Request){
 try{
  const raw=await req.json(); const parsed=requestSchema.safeParse(raw);
  if(!parsed.success)return Response.json({error:"Enter a valid GitHub issue URL."},{status:400});
  const target=parseIssueUrl(parsed.data.issueUrl);
  const [issue,repo]=await Promise.all([
   githubJson(`https://api.github.com/repos/${target.owner}/${target.repo}/issues/${target.number}`),
   githubJson(`https://api.github.com/repos/${target.owner}/${target.repo}`)
  ]);
  if(issue.pull_request)return Response.json({error:"Please use an issue URL, not a pull request URL."},{status:400});
  const tree=await githubJson(`https://api.github.com/repos/${target.owner}/${target.repo}/git/trees/${repo.default_branch}?recursive=1`);
  const entries=Array.isArray(tree.tree)?tree.tree.filter((x:any)=>x.type==="blob").slice(0,900):[];
  const paths=entries.map((x:any)=>String(x.path));
  const candidates=paths.filter((p:string)=>/\.(tsx?|jsx?|py|go|rs|java|kt|css|scss|json|ya?ml|md)$/.test(p)).slice(0,180);
  const context:RepoContext={owner:target.owner,repo:target.repo,branch:repo.default_branch,description:repo.description||"",paths:candidates,treeCount:paths.length,partial:Boolean(tree.truncated)};
  const result=await runPipeline({issue:{title:issue.title,body:issue.body||"",labels:(issue.labels||[]).map((x:any)=>x.name),state:issue.state},context,issueUrl:parsed.data.issueUrl});
  return Response.json(result);
 }catch(error){
  const message=error instanceof Error?error.message:"Unable to analyze this issue.";
  const status=message.includes("not found")?404:message.includes("rate limit")?429:400;
  return Response.json({error:message},{status});
 }
}