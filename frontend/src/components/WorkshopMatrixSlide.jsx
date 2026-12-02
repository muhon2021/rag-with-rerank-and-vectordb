export default function WorkshopMatrixSlide({
  rows = [],
  columns = ['Scenario', 'Recommended stack'],
}) {
  return (
    <div className="workshop-slide workshop-matrix-slide">
      <div className="matrix-table-wrap">
        <table className="matrix-table">
          <thead>
            <tr>
              <th scope="col">{columns[0]}</th>
              <th scope="col">{columns[1]}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.scenario}>
                <td className="matrix-scenario">{row.scenario}</td>
                <td className="matrix-stack">{row.stack}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
