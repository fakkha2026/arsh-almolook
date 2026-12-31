const R=Date.now.bind(Date);let off=+(process.env.OFF||0);globalThis.__off=v=>{off=v};globalThis.__real=R;const D=Date;
globalThis.Date=class extends D{constructor(...a){a.length?super(...a):super(R()+off)}static now(){return R()+off}};
