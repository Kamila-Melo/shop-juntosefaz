export async function processPayment(amount: number) {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  return { success: true, transactionId: `mock-${Date.now()}` };
}
