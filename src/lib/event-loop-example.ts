export async function runEventLoopExample(log: (message: string) => void) {
  log('Script starts');
  const timer = new Promise<void>((resolve) => {
    setTimeout(() => {
      log('Timer callback');
      resolve();
    }, 0);
  });
  Promise.resolve().then(() => log('Promise callback'));
  log('Script ends');
  await timer;
}
