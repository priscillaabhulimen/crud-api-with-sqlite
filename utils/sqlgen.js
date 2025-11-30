function generateCreateStatement(reqBody, table) {
  const columns = [];
  const values = [];
  for (const key in reqBody) {
    columns.push(key);
    values.push(reqBody[key]);
  }

  let sql = `INSERT INTO ${table} (${columns.join(", ")}) VALUES (${columns
    .map((_) => "?")
    .join(", ")});`;

  return {
    sql,
    values,
  };
}

function generateUpdateStatement(pkCol, reqBody, table) {
  const columns = [];
  const values = [];
  for (const key in reqBody) {
    columns.push(key);
    values.push(reqBody[key]);
  }

  const sql = `UPDATE ${table} SET ${columns
    .map((column) => `${column}=?`)
    .join(", ")} WHERE ${pkCol}=?;`;

  return {
    sql,
    values,
  };
}

function generateGetAllStatement(table, { columns = [] }) {
  const sql = `SELECT ${
    columns.length ? "*" : columns.join(", ")
  } FROM ${table};`;

  return {
    sql,
  };
}

function generateGetByFilterStatement(table, fkCol, { columns = [] }) {
  const baseSql = generateGetAllStatement(table, { columns: columns }).replace(
    /;$/,
    ""
  );
  const filter = fkCol ? ` WHERE ${fkCol}=?` : "";

  const sql = baseSql + filter + ";";

  return {
    sql,
  };
}

export default {
  generateCreateStatement,
  generateGetAllStatement,
  generateUpdateStatement,
};
