const rules={"opening":1000,"defaultAmount":5,"interval":10,"awards":{"seven":2500,"diamond":1000,"triple":100,"pair":20,"miss":0}};

                                 
                                                       
const noLimit      ={starts:0,ends:0,revision:0};
const readWindow='SELECT starts,ends,revision FROM nr_promotion WHERE id=?';
const day=86_400_000;
const dhaka=6*3600_000;
const ok=(data        ,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}});
const invalid=()=>ok({error:'invalid'},400);

// The client only needs the time window. Enforcement is part of the spin insert.
export async function playerWindow(db           ,now       ){
 const row=await db.prepare(readWindow).bind(1).first       ();
 return row&&(row.starts||row.ends)?{promotion:{starts:row.starts,ends:row.ends,now}}:{}
}
export async function setWindow(db           ,input      ,now       ){
 const {starts,ends,revision}=input;
 if(![starts,ends,revision].every(v=>/^(0|[1-9]\d{0,12})$/.test(v))||
    Object.keys(input).some(k=>!['action','starts','ends','revision'].includes(k)))return invalid();
 const [a,b,rev]=[Number(starts),Number(ends),Number(revision)];
 const valid=(n       )=>n===0||(n%60000===0&&n>=Date.UTC(2000,0,1)-dhaka&&n<Date.UTC(2100,0,1)-dhaka);
 if(!valid(a)||!valid(b)||(b&&b<=a))return invalid();
 // Compare and update in one statement to prevent stale admin tabs overwriting edits.
 const row=await db.prepare(`INSERT INTO nr_promotion(id,starts,ends,revision)
    SELECT 1,?,?,? WHERE COALESCE((SELECT revision FROM nr_promotion WHERE id=1),0)=?
    ON CONFLICT(id) DO UPDATE SET starts=excluded.starts,ends=excluded.ends,revision=excluded.revision
    RETURNING starts,ends,revision`).bind(a,b,rev+1,rev).first       ();
 return row?ok({promotion:row,now}):ok({error:'windowChanged'},409)
}

// Count actual net changes. Old no-change spins remain separate. Very large
// amounts are stored as exact decimal strings, so use their signs for counts.
const counts=`COUNT(s.turn) spins,
  COUNT(CASE WHEN s.change>0 OR CAST(json_extract(s.exact_totals,'$.change') AS INTEGER)>0 THEN 1 END) wins,
  COUNT(CASE WHEN s.change<0 OR CAST(json_extract(s.exact_totals,'$.change') AS INTEGER)<0 THEN 1 END) losses,
  COUNT(CASE WHEN s.jackpot>0 OR CAST(json_extract(s.exact_totals,'$.jackpot') AS INTEGER)>0 THEN 1 END) jackpots`;
export async function overview(db           ,body      ,now       ,windowMs       ){
 const search=body.search||'',filter=body.filter||'all',period=body.period||'today';
 if(!/^\d{0,8}$/.test(search)||!['all','today','active','blocked'].includes(filter)||
    !['today','week','all'].includes(period))return invalid();
 const offset=Number(body.offset||0);
 if(!Number.isSafeInteger(offset)||offset<0||offset>1000000)return invalid();
 const dayStart=Math.floor((now+dhaka)/day)*day-dhaka;
 const from=period==='all'?0:period==='week'?dayStart-6*day:dayStart;
 const scope=filter==='active'?' AND active=1':filter==='blocked'?' AND blocked=1':filter==='today'?' AND created>=?':'';
 const args=filter==='today'?[dayStart]:[];
 const q=(sql       ,...args                  )=>db.prepare(sql).bind(...args);
 const result=await db.batch                              ([
   q(`SELECT COUNT(*) total,COUNT(CASE WHEN created>=? THEN 1 END) today,
     COUNT(CASE WHEN blocked=0 AND EXISTS(SELECT 1 FROM nr_presence a WHERE a.profile=p.id AND seen>=?) THEN 1 END) active,
     COUNT(CASE WHEN blocked=1 THEN 1 END) blocked FROM nr_profiles p`,dayStart,now-windowMs),
   // Limit players before joining their spins. A balance always comes from
   // the most recent row, even if it predates the selected report range.
   q(`WITH page AS (
      SELECT * FROM (SELECT id,created,last_login,blocked,
        CASE WHEN blocked=0 AND EXISTS(SELECT 1 FROM nr_presence a WHERE a.profile=p.id AND seen>=?) THEN 1 ELSE 0 END AS active
        FROM nr_profiles p WHERE id LIKE ?) WHERE 1=1 ${scope} ORDER BY created DESC,id DESC LIMIT 11 OFFSET ?
     )
     SELECT p.*,COALESCE((SELECT CASE WHEN l.amount=0 THEN ?+l.score ELSE
       COALESCE(json_extract(l.exact_totals,'$.score'),l.score) END FROM nr_spins l
       WHERE l.profile=p.id ORDER BY l.turn DESC LIMIT 1),?) balance,${counts}
     FROM page p LEFT JOIN nr_spins s ON s.profile=p.id AND s.stamp BETWEEN ? AND ?
     GROUP BY p.id ORDER BY p.created DESC,p.id DESC`,
     now-windowMs,search+'%',...args,offset,rules.opening,rules.opening,from,now),
   q(`WITH played AS (
        SELECT profile,COALESCE(NULLIF(promo_turn,0),turn) AS turn,change,jackpot,exact_totals,
          COALESCE(json_extract(exact_totals,'$.score'),score) AS total
        FROM nr_spins WHERE stamp BETWEEN ? AND ?
      )
      SELECT ${counts},COUNT(DISTINCT s.profile) players,
      COUNT(CASE WHEN s.turn%10=0 THEN 1 END) rounds,
      COALESCE((SELECT total FROM played WHERE turn%10=0
        ORDER BY length(CAST(total AS TEXT)) DESC,CAST(total AS TEXT) DESC LIMIT 1),0) best
      FROM played s`,from,now),
   q(readWindow,1),
   q("SELECT COUNT(*) pending FROM nr_helpdesk WHERE answered IS NULL AND seq>=?",1)
 ]);
 const rows=result[1].results;
 return ok({stats:result[0].results[0],activity:result[2].results[0],rows:rows.slice(0,10),
   pending:result[4].results[0].pending,more:rows.length>10,now,period,from,promotion:result[3].results[0]||noLimit})
}
