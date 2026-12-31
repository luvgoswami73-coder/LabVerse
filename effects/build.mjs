import {build} from 'esbuild';
import {readFileSync,writeFileSync} from 'node:fs';
const {outputFiles}=await build({entryPoints:['main.jsx'],bundle:true,minify:true,jsx:'automatic',write:false,outfile:'bits.js',legalComments:'inline'});
const path='../ChemLab.html', original=readFileSync(path,'utf8').split('<!-- LabVerse effects -->')[0];
const get=ext=>outputFiles.find(f=>f.path.endsWith(ext)).text;
const license=readFileSync('LICENSE.md','utf8');
writeFileSync(path,original.replace(/<\/body><\/html>\s*$/,'')+'<!-- LabVerse effects -->\n<!--'+license+'-->\n<style>'+get('.css')+'</style><script>'+get('.js').replace(/<\/script/gi,'<\\/script')+'</script>\n</body></html>\n');

