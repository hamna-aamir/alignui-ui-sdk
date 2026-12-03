export default async ({ call }) => {
  const out = {};
  for (const [name, args] of [["get_styles", { type: "TEXT" }], ["get_styles", {}], ["get_variable_collections", {}], ["get_local_variable_collections", {}], ["get_variables", {}]]) {
    try { out[name + JSON.stringify(args)] = await call(name, args); } catch (e) { out[name + JSON.stringify(args)] = "ERR " + e.message; }
  }
  return out;
}
