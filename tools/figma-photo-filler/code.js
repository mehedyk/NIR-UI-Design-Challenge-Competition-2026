figma.showUI(__html__, { width: 340, height: 220 });
figma.ui.onmessage = async (files) => {
  let done = 0; const missed = [];
  await figma.loadAllPagesAsync();
  const slots = figma.root.findAllWithCriteria({ types: ['COMPONENT'] }).filter(c => c.name.startsWith('Photo slot/'));
  for (const f of files) {
    const key = f.name.replace(/\.[^.]+$/, '');
    const slot = slots.find(c => c.name === 'Photo slot/' + key);
    if (!slot) { missed.push(f.name); continue; }
    const image = figma.createImage(new Uint8Array(f.bytes));
    slot.fills = [{ type: 'IMAGE', scaleMode: 'FILL', imageHash: image.hash }];
    done++;
  }
  figma.ui.postMessage(`${done} photos placed.` + (missed.length ? ` No slot for: ${missed.join(', ')}` : ''));
};
