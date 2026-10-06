import City from '@civ-clone/core-city/City';
import Rule from '@civ-clone/core-rule/Rule';
import Unit from '@civ-clone/core-unit/Unit';
/** Processed when `Unit` helps `City` build its Wonder, before the unit is used up. */
export declare class WonderHelped extends Rule<[Unit, City], void> {}
export default WonderHelped;
