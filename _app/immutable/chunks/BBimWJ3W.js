function e(e,t,n){let r=[`subject=${encodeURIComponent(t)}`];return n!==void 0&&r.push(`body=${encodeURIComponent(n.replace(/\r?\n/g,`\r
`))}`),`mailto:${e}?${r.join(`&`)}`}function t(t,{name:n,email:r,school:i,message:a}){let o=[n,r,...i?[`Škola: ${i}`]:[]].join(`
`);return e(t,`Chci se přidat: ${n}`,`${a}

${o}`)}export{e as n,t};