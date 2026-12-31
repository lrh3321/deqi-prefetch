import { KSW81 } from './81ksw';
import { Aideao } from './aideao';
import { AbstractRebuilder } from './base';
import { Biqu33 } from './biqu33';
import { Boluomao } from './boluomao';
import { Cuoceng } from './cuoceng';
import { DDxs } from './ddxiaoshuo';
import { Deqi } from './deqixs';
import { Dmxs } from './dmxs';
import { Kudushu } from './kudushu';
import { RRSSK } from './rrssk';
import { UUKan } from './uukan';
import { WanbenRebuilder } from './wanben';

export const rebuilders: AbstractRebuilder[] = [
	new Aideao(),
	new Biqu33(),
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
