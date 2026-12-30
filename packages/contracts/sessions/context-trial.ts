/** Host-selected inputs for offline comparison. Never assembled from tool instructions. */
export type Citation={id:string;revision:string};
export type Fragment=Citation & {text:string};
export type CorpusTrial={
 corpus:Fragment[]; expected:string[]; query:string; limit:number; files:string[];
 direct:Citation[]; fts:Citation[]; graph:Citation[]; buildMs:{fts:number;graph:number};
};
export type RequestPart={id:string;kind:'markdown'|'code'|'data';text:string;claims:Record<string,string>};
export type ReadPin=Citation & {project:string};
