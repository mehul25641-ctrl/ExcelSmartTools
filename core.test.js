const test=require("node:test"),assert=require("node:assert/strict"),{dedupe,compare}=require("./core");
test("dedupe exact rows",()=>assert.deepEqual(dedupe([["ID"],[1],[1],["1"]]),{rows:[["ID"],[1],["1"]],removed:1}));
test("missing cells",()=>assert.equal(dedupe([["A","B"],[1],[1,null]]).removed,1));
test("multiplicity comparison",()=>assert.deepEqual(compare([["ID"],[1],[1],[2]],[["ID"],[1],[3]]),{header:["ID"],onlyA:[[1],[2]],onlyB:[[3]],matched:1}));
test("headers must match",()=>assert.throws(()=>compare([["a"],[1]],[["b"],[1]])));
test("empty header rejected",()=>assert.throws(()=>dedupe([["","B"],[1,2]])));
