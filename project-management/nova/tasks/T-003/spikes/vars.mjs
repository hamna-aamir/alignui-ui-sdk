export default async ({ call }) => ({ defs: await call("get_variable_defs", {}), tokens: await call("token_map", {}).catch(e => "ERR " + e.message) })
