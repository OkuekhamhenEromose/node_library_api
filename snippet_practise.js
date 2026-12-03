async function practise(items, size, fn){
  for(let i = 0; i < items.length; i += size){
    const end = Math.min(i + size, items.length)
    for(j = i; j < end; j++) fn(items[j])
      await new Promise((resolve)=> setImmediate(resolve))
  }

}
