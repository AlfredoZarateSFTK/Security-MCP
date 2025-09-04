const { spawn } = require('child_process');
const path = require('path');

const technology = process.argv[2];
const component = process.argv[3];

if (!technology || !component) {
  console.error('❌ Usage: node get-template.cjs <technology> <component>');
  process.exit(1);
}

console.log(`📋 Getting template: ${technology}/${component}`);
console.log('─'.repeat(50));

const server = spawn('node', [path.join(__dirname, '../dist/index.js')], {
  stdio: ['pipe', 'pipe', 'pipe']
});

const message = {
  jsonrpc: '2.0',
  id: 1,
  method: 'tools/call',
  params: {
    name: 'get_security_template',
    arguments: { technology, component }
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
    const template = response.result?.content?.[0]?.text || output;
    
    console.log('✨ Template generated:\n');
    console.log(template);
    console.log('\n💡 Copy and paste into your file');
  } catch (e) {
    console.log('📄 Template:', output);
  }
});