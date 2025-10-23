import { NextResponse } from 'next/server';

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomChoice<T>(arr: T[]) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function formatDate(d: Date) {
  return d.toISOString();
}

export async function GET() {
  const methods = ['card', 'bank', 'usdt', 'paypal']; // payment methods
  const statuses = ['success', 'pending', 'failed'];  // transaction statuses
  const now = new Date();                             // current date and time
  const transactions = [];                            // empty array to store generated transactions

  for (let i = 0; i < 500; i++) {
    const daysAgo = randomInt(0, 59);                 // pick random number of days ago
    const date = new Date(now);                       // copy current date
    date.setDate(now.getDate() - daysAgo);            // subtract those days to get past date

    const amount = +(Math.random() * 2000 + 1).toFixed(2); // random amount between 

    transactions.push({
      id: `x_${i}`,                                   // random ID (you had x__ originally)
      date: formatDate(date),
      amount,
      method: randomChoice(methods),
      status: randomChoice(statuses),
      user: {
        id: `u_${i}`,                                 // user ID
        name: ['Alice', 'Bob', 'Cathy', 'Dennis', 'Eve', 'Frank', 'Grace'][randomInt(0, 6)],
      },
    });
  }

  return NextResponse.json({ data: transactions }, { status: 200 });
}
