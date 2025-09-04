const fs = require('fs');
const { spawn } = require('child_process');
const path = require('path');

const filePath = process.argv[2];
if (!filePath) {
  console.error('❌ No file specified');
  process.exit(1);
}

const code = fs.readFileSync(filePath, 'utf8');
const filename = path.basename(filePath);

console.log(`🔍 Scanning: ${filename}`);
console.log('─'.repeat(50));

const server = spawn('node', [path.join(__dirname, '../dist/index.js')], {
  stdio: ['pipe', 'pipe', 'pipe']
});

const message = {
  jsonrpc: '2.0',
  id: 1,
  method: 'tools/call',
  params: {
    name: 'security_scan',
    arguments: { code, filename }
  }
};

server.stdin.write(JSON.stringify(message) + '\n');
server.stdin.end();

let output = '';
server.stdout.on('data', (data) => output += data.toString());

server.on('close', () => {
  try {
    const lines = output.split('\n').filter(line => line.trim());
    const response = JSON.parse(lines.find(line => line.includes('"result"')) || '{}');
    const result = JSON.parse(response.result?.content?.[0]?.text || '{}');
    
    const report = [
      `Security Scan Report - ${new Date().toISOString()}`,
      `File: ${filename}`,
      `Score: ${result.score}/100`,
      `Violations: ${result.violations?.length || 0}`,
      '',
      result.violations?.length > 0 ? 'Issues Found:' : 'No security issues found',
      ...(result.violations?.map((v, i) => `${i+1}. [${v.severity.toUpperCase()}] ${v.description}`) || [])
    ].join('\n');
    
    const reportFile = `security-report-${Date.now()}.txt`;
    fs.writeFileSync(reportFile, report);
    
    console.log(`📊 Score: ${result.score}/100`);
    console.log(`🚨 Violations: ${result.violations?.length || 0}`);
    
    if (result.violations?.length > 0) {
      console.log('\n🔴 Issues found:');
      result.violations.forEach((v, i) => {
        console.log(`${i+1}. [${v.severity.toUpperCase()}] ${v.description}`);
      });
    } else {
      console.log('\n✅ No security issues found');
    }
    
    console.log(`\n📄 Report saved to: ${reportFile}`);
  } catch (e) {
    console.log('📄 Resultado:', output);
  }
});