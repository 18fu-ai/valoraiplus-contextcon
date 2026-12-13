export type Verdict = 'APPROVE'|'REJECT'|'ESCALATE';
export type Request = {id:string; vendor:string; category:string; cents:number; authorized:boolean; exception:boolean; fault?:boolean};
export type Vendor = {id:string; restricted:boolean; historicalCents:number[]};
export type Rule = {id:string; field:'cents'|'restricted'|'authorized'|'exception'; op:'lte'|'eq'; value:number|boolean; failure:'REJECT'|'ESCALATE'; rationale:string};
export type Evidence = {id:string; kind:string; content:unknown};
export type Event = {step:string; at:string; detail:unknown};
export type Context = {mode:string; search(query:string, role:string, decisionId?:string):Promise<Evidence[]>; record(role:string, id:string, event:Event):Promise<void>; remember(e:Evidence):Promise<void>; artifact(id:string, bytes:string):Promise<unknown>};
