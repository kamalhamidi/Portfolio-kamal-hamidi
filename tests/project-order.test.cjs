const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
const { z } = require('zod');
const ids = ['00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000002'];

function setup({ authenticated = true, existing = ids, failedId } = {}) {
    const writes = [];
    const invalidations = [];
    const client = {
        auth: { getUser: async () => ({ data: { user: authenticated ? { id: 'admin' } : null }, error: null }) },
        from: () => ({
            select: async () => ({ data: existing.map(id => ({ id })), error: null }),
            update: fields => ({ eq: (_, id) => ({ select: () => ({ single: async () => {
                writes.push({ id, fields });
                return id === failedId ? { data: null, error: { message: 'failed' } } : { data: { id }, error: null };
            } }) }) }),
        }),
    };
    const source = fs.readFileSync(path.join(__dirname, '../lib/actions.ts'), 'utf8');
    const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
    const exports = {};
    vm.runInNewContext(compiled, { exports, require: name => {
        if (name === '@/lib/supabase/server') return { createClient: () => client };
        if (name === 'next/cache') return { revalidatePath: pathname => invalidations.push(pathname) };
        if (name === 'zod') return { z };
        throw new Error(`Unexpected import: ${name}`);
    }, Error, Set });
    return { reorder: exports.reorderProjects, writes, invalidations };
}

test('saves the requested order using only sort_order and refreshes both pages', async () => {
    const state = setup();
    assert.equal((await state.reorder([...ids].reverse())).success, true);
    assert.deepEqual(JSON.parse(JSON.stringify(state.writes)), [
        { id: ids[1], fields: { sort_order: 0 } },
        { id: ids[0], fields: { sort_order: 1 } },
    ]);
    assert.deepEqual(state.invalidations, ['/', '/admin/projects']);
});

test('rejects unauthenticated reordering before writing', async () => {
    const state = setup({ authenticated: false });
    assert.equal((await state.reorder(ids)).success, false);
    assert.equal(state.writes.length, 0);
});

test('rejects duplicate, malformed, empty, and stale project lists without writes', async () => {
    for (const list of [[ids[0], ids[0]], ['invalid'], [], [ids[0]]]) {
        const state = setup();
        assert.equal((await state.reorder(list)).success, false);
        assert.equal(state.writes.length, 0);
    }
});

test('reports partial failures honestly and invalidates stale page caches', async () => {
    const state = setup({ failedId: ids[1] });
    const result = await state.reorder(ids);
    assert.equal(result.success, false);
    assert.match(result.error, /not fully saved/);
    assert.deepEqual(state.invalidations, ['/', '/admin/projects']);
});
