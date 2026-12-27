export function uploadType(category){
 const types={z:'Z raporu',income:'Satış faturası',expense:'Fiş',purchase:'Alış faturası',sales:'Satış faturası',receipt:'Gider fişi',bank:'Banka hareketi'};
 if(!Object.hasOwn(types,category))throw Error('Belge türünü seç: alış faturası, satış faturası, gider fişi, Z raporu veya banka hareketi.');
 return types[category];
}
