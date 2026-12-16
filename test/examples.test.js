import {test} from "node:test";
import assert from "node:assert/strict";
import {plan} from "../examples/allocation.js";
test("sample allocation",()=>{assert.equal(plan.allocated,10000);assert.equal(plan.deferred,2500);assert.equal(plan.remaining,0);});
