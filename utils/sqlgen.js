function generateUpdateStatement(pkCol, pkVal, reqBody, table) {
  const columns = [];
  const values = [];
  for (const key in reqBody) {
    columns.push(key);
    values.push(reqBody[key]);
  }

  const sql = `UPDATE ${table} SET ${ columns.map(column => `${column}=?`).join(', ')} WHERE ${pkCol} = ${pkVal};`;

  return {
    sql,
    values,
  }
}

export default {
    generateUpdateStatement,
}