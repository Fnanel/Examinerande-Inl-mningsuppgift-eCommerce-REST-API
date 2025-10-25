import fetch from 'node-fetch';

async function sendTestMessage() {
  const response = await fetch('http://localhost:5000/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Test User',
      email: 'test@example.com',
      message: 'Hello, this is a test message.'
    })
  });

  const data = await response.json();
  console.log('Status:', response.status);
  console.log('Response:', data);
}

sendTestMessage();
