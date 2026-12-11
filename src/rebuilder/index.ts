import { AbstractRebuilder } from './base';
import { Aideao } from './aideao';
import { Boluomao, RRSSK } from './rrssk';
import { Cuoceng } from './cuoceng';
import { DDxs } from './ddxiaoshuo';
import { Deqi } from './deqixs';
import { Dmxs } from './dmxs';
import { KSW81 } from './81ksw';
import { Kudushu } from './kudushu';
import { WanbenRebuilder } from './wanben';
import { UUKan } from './uukan';
export { handleBiqu33Route } from './biqu33';

export const rebuilders: AbstractRebuilder[] = [
	new Aideao(),
	new Boluomao(),
	new Cuoceng(),
	new DDxs(),
	new Deqi(),
	new Dmxs(),
	new KSW81(),
	new Kudushu(),
	new WanbenRebuilder(),
	new UUKan(),
	new RRSSK()
];
