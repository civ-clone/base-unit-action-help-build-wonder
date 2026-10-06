import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
import Action from '@civ-clone/core-unit/Action';
import City from '@civ-clone/core-city/City';
import Tile from '@civ-clone/core-world/Tile';
import Unit from '@civ-clone/core-unit/Unit';
/** A Caravan (or any unit the ruleset allows) adds its shields to the Wonder `city()` is building. How much it adds is up to the `WonderHelped` rules. The unit is used up. */
export declare class HelpBuildWonder extends Action {
  private _city;
  constructor(
    from: Tile,
    to: Tile,
    unit: Unit,
    city: City,
    ruleRegistry?: RuleRegistry
  );
  forUnit(unit: Unit): HelpBuildWonder;
  perform(): void;
}
export default HelpBuildWonder;
