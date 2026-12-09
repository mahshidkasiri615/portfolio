self.onmessage = () => {
  const products = Array.from({length: 18000}, (_,id) => ({id, price: (id * 19) % 521}));
  const query = Array.from({length: 1000}, (_,i) => (i * 5333) % products.length);

  const scan = () => query.reduce((total,id) => total + products.find(item => item.id === id).price, 0);
  const indexed = () => {
    const index = new Map(products.map(item => [item.id,item.price]));
    return query.reduce((total,id) => total + index.get(id), 0);
  };

  const operations = [scan,indexed];
  const samples = [[],[]];
  const record = (entries) => {
    for (const entry of entries) samples[Number(entry.name)].push(entry.duration);
  };
  const observer = typeof PerformanceObserver === 'function' && PerformanceObserver.supportedEntryTypes.includes('measure')
    ? new PerformanceObserver(list => record(list.getEntries())) : null;
  observer?.observe({entryTypes:['measure']});
  let expected;
  for (let run = -1; run < 7; run++) {
    // Alternate execution order and discard one warm-up per strategy.
    for (const index of run % 2 === 0 ? [0,1] : [1,0]) {
      performance.mark('start');
      const result = operations[index]();
      if (run >= 0) performance.measure(String(index),'start');
      performance.clearMarks();
      expected ??= result;
      if (result !== expected) {
        observer?.disconnect();
        self.postMessage({error:true});
        return;
      }
    }
  }
  record(observer?.takeRecords() ?? performance.getEntriesByType('measure'));
  observer?.disconnect();
  self.postMessage(samples.map(times => times.sort((a,b) => a-b)[3]));
};
