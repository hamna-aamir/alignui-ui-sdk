export default async ({ call }) => {
  const out = {};
  for (const [name, args] of [["get_styles", {}], ["get_local_variable_collections", {}], ["get_variable_collections", {}]]) {
    try { out[name] = await call(name, args); } catch (e) { out[name] = "ERR " + e.message; }
  }
  return out;
}
