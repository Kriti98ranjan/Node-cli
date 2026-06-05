#!/usr/bin/env node
const fs = require('fs');
const args = process.argv.slice(2);
function getArg(n){ const i=args.indexOf(n); return i!==-1?args[i+1]:null; }
const file = getArg('--file');
const topN = parseInt(getArg('--top'))||10;
const minLen = parseInt(getArg('--minLen'))||1;
const uniqueOnly = args.includes('--unique');
if(!file){console.error('Error: --file required');process.exit(1);}
if(!fs.existsSync(file)){console.error('Error: File not found:',file);process.exit(1);}
console.log('\nReading file:', file);
const text = fs.readFileSync(file,'utf8');
const allWords = text.toLowerCase().replace(/[^a-z\s]/g,'').split(/\s+/).filter(Boolean);
const filtered = allWords.filter(w=>w.length>=minLen);
const uniqueSet = [...new Set(filtered)];
const longest = filtered.reduce((a,b)=>a.length>=b.length?a:b,'');
const shortest = filtered.reduce((a,b)=>a.length<=b.length?a:b,filtered[0]||'');
const freq={}; filtered.forEach(w=>{freq[w]=(freq[w]||0)+1;});
const topWords=Object.entries(freq).sort((a,b)=>b[1]-a[1]).slice(0,topN);
const stats={totalWords:allWords.length,uniqueWords:uniqueSet.length,filteredWords:filtered.length,minLenUsed:minLen,longestWord:{word:longest,chars:longest.length},shortestWord:{word:shortest,chars:shortest.length},topWords:topWords.map(([w,c])=>({word:w,count:c}))};
console.log('\n========== WORD STATISTICS ==========');
console.log('Total Words    :', stats.totalWords);
console.log('Unique Words   :', stats.uniqueWords);
console.log('Filtered Words :', stats.filteredWords, '(minLen >=', minLen+')');
console.log('Longest Word   :', stats.longestWord.word, '('+stats.longestWord.chars+' chars)');
console.log('Shortest Word  :', stats.shortestWord.word, '('+stats.shortestWord.chars+' chars)');
console.log('\n--- TOP '+topN+' MOST REPEATED WORDS ---');
stats.topWords.forEach((w,i)=>console.log((i+1)+'.', w.word, '-', w.count, 'times'));
console.log('=====================================\n');
if(!fs.existsSync('output')) fs.mkdirSync('output');
fs.writeFileSync('output/stats.json',JSON.stringify(stats,null,2));
console.log('Saved -> output/stats.json'); 
// --minLen flag: filters words by minimum character length 
 
// --unique flag: displays only unique words count 
