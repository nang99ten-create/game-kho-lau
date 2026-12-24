// Gói màn 1 cho cùng khuôn với các màn khác
import * as M1 from './man1.js'; import * as V from './ve.js';
const DICH = { noi: [655, 1400], nap: [660, 1180], bac: [585, 830], meo: [170, 1440], bep: [660, 1780], cai: [170, 1030] };
export const m1 = {
  so: 1, M: { ...M1, tam: (s, d) => DICH[d] }, V, nhac: { nhac_man: .9, nhac_nong: 0, s_soi: .06 },
  D: { tde: ['Thoát rồi!', 'Bị cắn rồi!'], hoi: 'Bạn đoán ra quán chay từ lúc nào?', ket: [['bac11', 'Thoát thân'], ['bac8', 'Cắn trúng xương']] },
  cach: [
    { ten: 'Thắng, có làm sai một lần cho vui', ds: [['nap', 'nap'], ['rau', 'noi'], ['dao', 'cai'], ['cai', 'bac'], ['ca', 'meo'], ['radio', 'bac']] },
    { ten: 'Thắng nhanh, làm đúng hết', ds: [['rau', 'noi'], ['dao', 'cai'], ['cai', 'bac'], ['ca', 'meo'], ['radio', 'bac']] },
    { ten: 'Thua, làm sai hết', ds: [['ot', 'noi'], ['quat', 'bep'], ['radio', 'bac']] },
  ],
};
